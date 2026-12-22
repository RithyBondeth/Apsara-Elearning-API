import {
  code,
  fillBlank,
  lesson,
  mc,
  playCss,
  table,
  trueFalse,
} from '../helpers.mjs';

export const CSS_GRID = lesson({
  title: 'Grid៖ ជួរ និងជួរឈរ',
  slug: 'css-grid',
  minutes: 45,
  objectives: [
    'បង្កើតក្រឡាដោយ `display: grid`។',
    'កំណត់ជួរឈរដោយ `fr` និង `repeat()`។',
    'ធ្វើឲ្យធាតុមួយលាតលើជួរឈរច្រើន។',
  ],
  body: `
## ពេល Flexbox មិនគ្រប់គ្រាន់

Flexbox រៀបតាម **មួយទិស**៖ ដេក ឬឈរ។ ប៉ុន្តែកាលវិភាគសិក្សាមានទាំងជួរដេក និងជួរឈរ ដូចក្ដារអុក។ សម្រាប់ **ពីរទិស** យើងប្រើ **Grid**។

${table(
  ['ចង់រៀប', 'ប្រើ'],
  [
    ['ម៉ឺនុយ ប៊ូតុង ក្បាលទំព័រ', 'Flexbox'],
    ['ក្រឡាកាត រូបភាព ទំព័រមានចំហៀង', 'Grid'],
  ],
)}

ដូច Flexbox ដែរ អ្នកសរសេរ \`display: grid\` លើ **container** ហើយកូនផ្ទាល់ចូលក្នុងក្រឡាម្ដងមួយៗ។

### ឧទាហរណ៍៖ ក្រឡាបីជួរឈរ

${playCss(
  `
<div class="grid">
  <div>1</div>
  <div>2</div>
  <div>3</div>
  <div>4</div>
  <div>5</div>
  <div>6</div>
</div>
`,
  `
.grid {
  display: grid;
  grid-template-columns: 100px 100px 100px;
  gap: 0.5rem;
}

.grid div {
  color: white;
  background-color: #0f766e;
  padding: 1rem;
  text-align: center;
}
`,
)}

\`grid-template-columns\` មានលេខបី ដូច្នេះមានជួរឈរបី។ លេខ 4 ចុះទៅជួរដេកថ្មី **ដោយខ្លួនឯង**។ បន្ថែម \`100px\` មួយទៀត រួចមើល។

## fr៖ ចំណែកនៃកន្លែងទំនេរ

\`100px\` រឹង ហើយទុកចន្លោះទទេនៅស្ដាំ។ \`fr\` (fraction) មានន័យថា «មួយចំណែក» ដូចចែកនំ៖

${table(
  ['កូដ', 'លទ្ធផល'],
  [
    ['`1fr 1fr`', 'ពីរជួរឈរស្មើគ្នា'],
    ['`2fr 1fr`', 'ជួរឈរទីមួយធំទ្វេដង'],
    ['`200px 1fr`', 'ទីមួយ `200px` ទីពីរយកអ្វីដែលសល់'],
  ],
)}

### ឧទាហរណ៍៖ ចែកចំណែក

${playCss(
  `
<div class="grid equal">
  <div>1fr</div>
  <div>1fr</div>
</div>
<div class="grid double">
  <div>2fr</div>
  <div>1fr</div>
</div>
<div class="grid fixed">
  <div>120px</div>
  <div>1fr</div>
</div>
`,
  `
.grid {
  display: grid;
  gap: 0.5rem;
  margin-bottom: 0.5rem;
}

.grid div {
  color: white;
  background-color: #1e3a5f;
  padding: 1rem;
}

.equal {
  grid-template-columns: 1fr 1fr;
}

.double {
  grid-template-columns: 2fr 1fr;
}

.fixed {
  grid-template-columns: 120px 1fr;
}
`,
)}

ប្ដូររវាង **ទូរស័ព្ទ** និង **កុំព្យូទ័រ**។ \`fr\` រីក និងរួម តែ \`120px\` នៅដដែល។

## repeat៖ កុំសរសេរដដែលៗ

${code(
  `
.week {
  grid-template-columns: repeat(5, 1fr);
}
`,
  'css',
)}

វាដូចសរសេរ \`1fr 1fr 1fr 1fr 1fr\`។ លេខទីមួយជាចំនួនជួរឈរ។

## លាតលើជួរឈរច្រើន

\`grid-column: span 2\` ធ្វើឲ្យ **item** មួយយកពីរជួរឈរ។ សរសេរវាលើកូន មិនមែន container ទេ។

ចង់ឲ្យពេញជួរ ទោះមានប៉ុន្មានជួរឈរ? ប្រើ \`grid-column: 1 / -1\` គឺពីខ្សែទីមួយ ដល់ខ្សែចុងក្រោយ។

### ឧទាហរណ៍៖ កាលវិភាគសិក្សា

${playCss(
  `
<div class="week">
  <h2>កាលវិភាគថ្នាក់ទី 9</h2>
  <div>ច័ន្ទ<br>គណិត</div>
  <div>អង្គារ<br>ខ្មែរ</div>
  <div>ពុធ<br>រូប</div>
  <div class="long">ព្រហស្បតិ៍ និងសុក្រ<br>គម្រោងវិទ្យាសាស្ត្រ</div>
  <div>សៅរ៍<br>កីឡា</div>
</div>
`,
  `
.week {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 0.5rem;
}

.week h2 {
  grid-column: 1 / -1;
  margin: 0;
}

.week div {
  color: #222222;
  background-color: #fde68a;
  padding: 0.75rem;
}

.week .long {
  color: white;
  background-color: #7c2d12;
  grid-column: span 2;
}
`,
)}

## ទំព័រមានចំហៀង

ទម្រង់ \`200px 1fr\` សមសម្រាប់ទំព័រដែលមានម៉ឺនុយចំហៀង៖

${playCss(
  `
<div class="page">
  <aside>
    <strong>ជំពូក</strong>
    <p>1. ដី</p>
    <p>2. ទឹក</p>
    <p>3. គ្រាប់ពូជ</p>
  </aside>
  <main>
    <h1>ដាំបន្លែនៅផ្ទះ</h1>
    <p>អ្នកអាចដាំត្រកួនក្នុងធុងតូចមួយ។ ដាក់វានៅកន្លែងមានពន្លឺ ហើយស្រោចទឹករាល់ព្រឹក។</p>
  </main>
</div>
`,
  `
.page {
  display: grid;
  grid-template-columns: 150px 1fr;
  gap: 1rem;
}

aside {
  color: white;
  background-color: #0f766e;
  padding: 1rem;
}

main {
  color: #222222;
  background-color: #f0fdf4;
  padding: 1rem;
}
`,
)}

លើទូរស័ព្ទ ចំហៀងនេះចង្អៀត។ នៅជំពូកទី 5 អ្នកនឹងរៀនដាក់វានៅលើគ្នា ពេលអេក្រង់តូច។

## កំហុសដែលជួបញឹកញាប់

- **មានតែ \`display: grid\`** — គ្មាន \`grid-template-columns\` មានតែមួយជួរឈរ ដូច្នេះមើលទៅដូចមិនប្ដូរ។
- **ប្រើ \`%\` ជាមួយ \`gap\`** — \`50% 50%\` បូក gap លើសទទឹង។ ប្រើ \`fr\` វិញ។
- **\`repeat(3 1fr)\`** — ខ្វះ \`,\`។ សរសេរ \`repeat(3, 1fr)\`។
- **\`span\` ធំជាងចំនួនជួរឈរ** — Grid បង្កើតជួរឈរបន្ថែម ហើយទំព័រខូចរាង។
`,
  task: `
រៀបផ្នែកនេះដោយ Grid៖

1. \`.results\`៖ **ពីរ** ជួរឈរស្មើគ្នា ចន្លោះ \`1rem\`។ ប្រើ \`repeat()\`។
2. \`h2\`៖ លាតពេញជួរ។
3. \`.winner\`៖ យកពីរជួរឈរ។

${playCss(
  `
<div class="results">
  <h2>លទ្ធផលប្រណាំងទូក</h2>
  <div class="winner">លេខ 1៖ ទូកនាគមាស</div>
  <div>លេខ 2៖ ទូកសែនជ័យ</div>
  <div>លេខ 3៖ ទូកទន្លេសាប</div>
</div>
`,
  `
.results div {
  color: #222222;
  background-color: #e0f2fe;
  padding: 1rem;
}

.results .winner {
  background-color: #fde68a;
}
`,
)}
`,
  answer: `
${playCss(
  `
<div class="results">
  <h2>លទ្ធផលប្រណាំងទូក</h2>
  <div class="winner">លេខ 1៖ ទូកនាគមាស</div>
  <div>លេខ 2៖ ទូកសែនជ័យ</div>
  <div>លេខ 3៖ ទូកទន្លេសាប</div>
</div>
`,
  `
.results {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1rem;
}

.results h2 {
  grid-column: 1 / -1;
  margin: 0;
}

.results div {
  color: #222222;
  background-color: #e0f2fe;
  padding: 1rem;
}

.results .winner {
  background-color: #fde68a;
  grid-column: span 2;
}
`,
)}

នៅទីនេះ \`span 2\` និង \`1 / -1\` ឲ្យលទ្ធផលដូចគ្នា ព្រោះមានតែពីរជួរឈរ។
`,
  keyPoints: [
    'Flexbox រៀបមួយទិស ហើយ Grid រៀបពីរទិស។',
    '`grid-template-columns` កំណត់ចំនួន និងទទឹងជួរឈរ។',
    '`1fr` ជាមួយចំណែកនៃកន្លែងទំនេរ។',
    '`repeat(3, 1fr)` បង្កើតបីជួរឈរស្មើគ្នា។',
    '`grid-column: span 2` ធ្វើឲ្យ item យកពីរជួរឈរ។',
  ],
  questions: [
    mc(
      '`grid-template-columns: 1fr 1fr 1fr;` បង្កើតប៉ុន្មានជួរឈរ?',
      [
        ['3', true],
        ['1', false],
        ['2', false],
        ['6', false],
      ],
      'តម្លៃនីមួយៗជាជួរឈរមួយ។',
    ),
    mc(
      'កូដណាដូចនឹង `1fr 1fr 1fr 1fr`?',
      [
        ['`repeat(4, 1fr)`', true],
        ['`repeat(1fr, 4)`', false],
        ['`repeat(4 1fr)`', false],
        ['`4fr`', false],
      ],
      'ចំនួនមកមុន បន្ទាប់មក `,` រួចទំហំ។',
    ),
    mc(
      'ក្នុង `2fr 1fr` បើគ្មាន gap ហើយទទឹង `600px` តើជួរឈរទីមួយប៉ុន្មាន?',
      [
        ['`400px`', true],
        ['`300px`', false],
        ['`200px`', false],
        ['`600px`', false],
      ],
      'មាន 3 ចំណែក មួយចំណែក 200 ដូច្នេះ 2 ចំណែកស្មើ 400។',
    ),
    mc(
      'Container មានបីជួរឈរ និង item ប្រាំ។ Item ទី 4 នៅឯណា?',
      [
        ['ដើមជួរដេកទីពីរ', true],
        ['ចុងជួរដេកទីមួយ', false],
        ['វាមិនបង្ហាញ', false],
        ['ជាន់លើ item ទី 3', false],
      ],
      'Grid បង្កើតជួរដេកថ្មីដោយខ្លួនឯង។',
    ),
    mc(
      'កូដណាឲ្យ item យកពីរជួរឈរ?',
      [
        ['`grid-column: span 2;`', true],
        ['`grid-template-columns: 2;`', false],
        ['`gap: 2;`', false],
        ['`width: 2fr;`', false],
      ],
      'សរសេរវាលើ item ខ្លួនឯង។',
    ),
    mc(
      'ការងារណាសមនឹង Grid ជាង Flexbox?',
      [
        ['ក្រឡាកាតដែលមានជួរដេក និងជួរឈរ', true],
        ['ម៉ឺនុយមួយជួរ', false],
        ['ប៊ូតុងពីរក្បែរគ្នា', false],
        ['រូបមួយក្បែរឈ្មោះ', false],
      ],
      'Grid រៀបពីរទិសក្នុងពេលតែមួយ។',
    ),
    trueFalse(
      '`display: grid` តែឯង បង្កើតបីជួរឈរ។',
      false,
      'វាមានតែមួយជួរឈរ រហូតដល់អ្នកសរសេរ `grid-template-columns`។',
    ),
    trueFalse(
      '`grid-column: 1 / -1` លាតពេញជួរ ទោះមានប៉ុន្មានជួរឈរ។',
      true,
      '`-1` គឺខ្សែចុងក្រោយ។',
    ),
    trueFalse(
      '`gap` ដំណើរការក្នុង Grid ដូចក្នុង Flexbox។',
      true,
      'ក្នុង Grid វាដាក់ចន្លោះទាំងរវាងជួរដេក និងជួរឈរ។',
    ),
    fillBlank(
      'បំពេញឯកតាសម្រាប់ «មួយចំណែក»៖ `grid-template-columns: 200px 1__;`',
      ['fr', 'FR', 'Fr'],
      '`fr` មកពី fraction មានន័យថាចំណែក។',
    ),
  ],
});
