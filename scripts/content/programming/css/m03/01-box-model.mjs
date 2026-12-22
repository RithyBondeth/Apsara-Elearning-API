import {
  code,
  fillBlank,
  lesson,
  mc,
  playCss,
  table,
  trueFalse,
} from '../helpers.mjs';

export const CSS_BOX_MODEL = lesson({
  title: 'ប្រអប់៖ padding, border និង margin',
  slug: 'css-box-model',
  minutes: 45,
  objectives: [
    'ប្រាប់ឈ្មោះស្រទាប់ទាំងបួនរបស់ប្រអប់។',
    'ជ្រើសរវាង `padding` និង `margin` ឲ្យត្រូវ។',
    'សរសេរគម្លាតតាមទម្រង់ខ្លី។',
  ],
  body: `
## ធាតុនីមួយៗជាប្រអប់

Browser គូរធាតុនីមួយៗជា **ប្រអប់ចតុកោណ**។ សូម្បីតែចំណងជើងមួយបន្ទាត់ក៏ជាប្រអប់ដែរ។ គិតពីរូបថតក្នុងស៊ុមនៅលើជញ្ជាំង៖

${table(
  ['ស្រទាប់', 'ក្នុងរូបថត', 'តួនាទី'],
  [
    ['content', 'រូបថត', 'អក្សរ ឬរូប'],
    ['`padding`', 'ក្រដាសសជុំវិញរូប', 'គម្លាត **ខាងក្នុង** ស៊ុម'],
    ['`border`', 'ស៊ុមឈើ', 'បន្ទាត់ជុំវិញ'],
    ['`margin`', 'ចន្លោះដល់រូបបន្ទាប់', 'គម្លាត **ខាងក្រៅ** ស៊ុម'],
  ],
)}

ពីក្នុងទៅក្រៅ៖ content → padding → border → margin។ នេះហៅថា **box model**។

### ឧទាហរណ៍៖ មើលស្រទាប់ទាំងបួន

${playCss(
  `
<p class="card">សំបុត្រទីមួយ</p>
<p class="card">សំបុត្រទីពីរ</p>
`,
  `
.card {
  color: #222222;
  background-color: #fde68a;
  padding: 24px;
  border: 4px solid #0f766e;
  margin: 32px;
}
`,
)}

- ពណ៌លឿងលាតដល់ **padding** ព្រោះ padding នៅខាងក្នុងប្រអប់។
- **margin** ថ្លាជានិច្ច។ វាគ្មានពណ៌ទេ។

ប្ដូរ \`padding\` ទៅ \`0\` រួចប្ដូរ \`margin\` ទៅ \`0\`។ មើលថាអ្វីប្ដូរ។

## padding ឬ margin?

សួរខ្លួនឯងថា៖ «ខ្ញុំចង់បានចន្លោះនៅណា?»

- អក្សរជិតស៊ុមពេក → **padding**។
- ប្រអប់ពីរជិតគ្នាពេក → **margin**។

## កំណត់ម្ខាងៗ

${code(
  `
.card {
  padding-top: 8px;
  padding-right: 16px;
  padding-bottom: 8px;
  padding-left: 16px;
}
`,
  'css',
)}

\`margin\` ក៏មានទម្រង់ដូចគ្នា ដូចជា \`margin-bottom\` ដែលអ្នកបានជួបរួចហើយ។

## ទម្រង់ខ្លី

${table(
  ['សរសេរ', 'ន័យ'],
  [
    ['`padding: 16px;`', 'ទាំងបួនខាង'],
    ['`padding: 8px 16px;`', 'លើ-ក្រោម `8px` ហើយឆ្វេង-ស្ដាំ `16px`'],
    ['`padding: 4px 8px 12px 16px;`', 'លើ, ស្ដាំ, ក្រោម, ឆ្វេង'],
  ],
)}

លេខបួនដើរតាម **ទ្រនិចនាឡិកា** ដោយចាប់ផ្ដើមពីលើ។

ប្រើ \`rem\` សម្រាប់គម្លាត ដើម្បីឲ្យវាធំតាមទំហំអក្សរ៖ \`1rem\` ធម្មតាស្មើ \`16px\`។

### ឧទាហរណ៍៖ កាតមុខម្ហូប

${playCss(
  `
<div class="menu-item">
  <h2>អាម៉ុកត្រី</h2>
  <p>ត្រីចំហុយក្នុងស្លឹកចេក។ 12000 រៀល</p>
</div>
<div class="menu-item">
  <h2>ឡុកឡាក់</h2>
  <p>សាច់គោឆាជាមួយម្រេចកំពត។ 15000 រៀល</p>
</div>
`,
  `
.menu-item {
  color: #222222;
  background-color: #fff7ed;
  padding: 1rem 1.5rem;
  margin-bottom: 1.5rem;
}

h2 {
  margin: 0;
}

p {
  margin: 0.5rem 0 0;
}
`,
)}

\`margin: 0.5rem 0 0;\` មានលេខបី៖ លើ, ឆ្វេង-ស្ដាំ, ក្រោម។

## Browser មាន margin រួចហើយ

\`h1\`, \`p\` និង \`ul\` មាន margin ពីដើម ទោះអ្នកមិនបានសរសេរអ្វីសោះ។ \`body\` ក៏មានប្រហែល \`8px\` ដែរ។ នេះជាមូលហេតុដែលពណ៌ក្បាលទំព័រមិនប៉ះគែមអេក្រង់។ ដើម្បីដកវាចេញ៖

${code(
  `
body {
  margin: 0;
}
`,
  'css',
)}

## Margin លើ-ក្រោម រួមគ្នា

បើកថាខណ្ឌទីមួយមាន \`margin-bottom: 30px\` ហើយកថាខណ្ឌបន្ទាប់មាន \`margin-top: 20px\` តើចន្លោះប៉ុន្មាន? មិនមែន \`50px\` ទេ គឺ **\`30px\`**។ Margin លើ-ក្រោមដែលប៉ះគ្នា រួមជាមួយ ហើយ **លេខធំឈ្នះ**។ នេះហៅថា *margin collapse*។

### ឧទាហរណ៍៖ 30 និង 20 បាន 30

${playCss(
  `
<p class="first">ទីមួយ</p>
<p class="second">ទីពីរ</p>
`,
  `
p {
  color: white;
  background-color: #1e3a5f;
}

.first {
  margin-bottom: 30px;
}

.second {
  margin-top: 20px;
}
`,
)}

ប្ដូរ \`20px\` ទៅ \`30px\`៖ គ្មានអ្វីប្ដូរ។ ប្ដូរទៅ \`60px\`៖ ចន្លោះធំឡើង។ ដើម្បីកុំឲ្យច្រឡំ ប្រើតែ \`margin-bottom\`។

## កំហុសដែលជួបញឹកញាប់

- **ប្រើ margin ពេលចង់ឲ្យផ្ទៃពណ៌ធំ** — ផ្ទៃពណ៌មិនលាតដល់ margin ទេ។ ប្រើ padding។
- **\`padding: 10;\`** — ខ្វះឯកតា។ មានតែ \`0\` ដែលមិនត្រូវការឯកតា។
- **ប្រើ \`,\` រវាងលេខ** — សរសេរ \`8px 16px\` មិនមែន \`8px, 16px\` ទេ។
- **\`padding\` អវិជ្ជមាន** — មិនអាចទេ។ \`margin\` អាច តែជៀសវាងសិន។
`,
  task: `
កាតទាំងពីរនេះចង្អៀតពេក។ កែតែ CSS៖

1. ដាក់ចន្លោះខាងក្នុង \`1rem\` លើ-ក្រោម និង \`1.25rem\` ឆ្វេង-ស្ដាំ ដោយប្រើ **មួយបន្ទាត់**។
2. ដាក់ចន្លោះ \`1rem\` រវាងកាត។
3. ដាក់ស៊ុម \`2px solid #0f766e\`។
4. ដក margin ចេញពី \`h2\`។

${playCss(
  `
<div class="student">
  <h2>ចាន់ថា</h2>
  <p>ចូលចិត្តគណិតវិទ្យា</p>
</div>
<div class="student">
  <h2>ស្រីពៅ</h2>
  <p>ចូលចិត្តគំនូរ</p>
</div>
`,
  `
.student {
  color: #222222;
  background-color: #f0fdf4;
}
`,
)}
`,
  answer: `
${playCss(
  `
<div class="student">
  <h2>ចាន់ថា</h2>
  <p>ចូលចិត្តគណិតវិទ្យា</p>
</div>
<div class="student">
  <h2>ស្រីពៅ</h2>
  <p>ចូលចិត្តគំនូរ</p>
</div>
`,
  `
.student {
  color: #222222;
  background-color: #f0fdf4;
  padding: 1rem 1.25rem;
  border: 2px solid #0f766e;
  margin-bottom: 1rem;
}

h2 {
  margin: 0;
}
`,
)}
`,
  keyPoints: [
    'ប្រអប់មាន content, padding, border និង margin ពីក្នុងទៅក្រៅ។',
    'Padding ជាគម្លាតខាងក្នុង ហើយ margin ជាគម្លាតខាងក្រៅ។',
    'លេខបួនដើរតាមទ្រនិចនាឡិកា៖ លើ ស្ដាំ ក្រោម ឆ្វេង។',
    'Margin លើ-ក្រោមដែលប៉ះគ្នា រួមគ្នា ហើយលេខធំឈ្នះ។',
  ],
  questions: [
    mc(
      'លំដាប់ស្រទាប់ពីក្នុងទៅក្រៅគឺអ្វី?',
      [
        ['content, padding, border, margin', true],
        ['content, margin, border, padding', false],
        ['margin, border, padding, content', false],
        ['border, content, padding, margin', false],
      ],
      'Padding នៅខាងក្នុងស៊ុម ហើយ margin នៅខាងក្រៅ។',
    ),
    mc(
      'អក្សរនៅជិតស៊ុមពេក។ ត្រូវបន្ថែមអ្វី?',
      [
        ['`padding`', true],
        ['`margin`', false],
        ['`color`', false],
        ['`font-weight`', false],
      ],
      'Padding ជាចន្លោះរវាងខ្លឹមសារ និងស៊ុម។',
    ),
    mc(
      'ប្រអប់ពីរនៅជិតគ្នាពេក។ ត្រូវបន្ថែមអ្វី?',
      [
        ['`margin`', true],
        ['`padding`', false],
        ['`line-height`', false],
        ['`background-color`', false],
      ],
      'Margin ជាចន្លោះខាងក្រៅប្រអប់។',
    ),
    mc(
      '`padding: 8px 16px;` មានន័យថាអ្វី?',
      [
        ['លើ-ក្រោម `8px` ឆ្វេង-ស្ដាំ `16px`', true],
        ['លើ-ក្រោម `16px` ឆ្វេង-ស្ដាំ `8px`', false],
        ['លើ `8px` ក្រោម `16px` ប៉ុណ្ណោះ', false],
        ['ទាំងបួនខាង `24px`', false],
      ],
      'លេខទីមួយសម្រាប់លើ-ក្រោម លេខទីពីរសម្រាប់ឆ្វេង-ស្ដាំ។',
    ),
    mc(
      'ក្នុង `margin: 1px 2px 3px 4px;` ខាងឆ្វេងប៉ុន្មាន?',
      [
        ['`4px`', true],
        ['`1px`', false],
        ['`2px`', false],
        ['`3px`', false],
      ],
      'លំដាប់គឺលើ ស្ដាំ ក្រោម ឆ្វេង។',
    ),
    mc(
      'កថាខណ្ឌមួយមាន `margin-bottom: 40px` ហើយបន្ទាប់មាន `margin-top: 25px`។ ចន្លោះប៉ុន្មាន?',
      [
        ['`40px`', true],
        ['`65px`', false],
        ['`25px`', false],
        ['`15px`', false],
      ],
      'Margin លើ-ក្រោមរួមគ្នា ហើយលេខធំឈ្នះ។',
    ),
    trueFalse(
      'ពណ៌ផ្ទៃខាងក្រោយលាតដល់ margin។',
      false,
      'Margin ថ្លាជានិច្ច។ ពណ៌លាតដល់ padding។',
    ),
    trueFalse(
      '`body` មាន margin ពីដើម ទោះអ្នកមិនសរសេរ CSS។',
      true,
      'Browser ដាក់ប្រហែល `8px`។ ប្រើ `margin: 0` ដើម្បីដកចេញ។',
    ),
    trueFalse(
      '`padding: 8px, 16px;` ត្រឹមត្រូវ។',
      false,
      'ប្រើដកឃ្លារវាងលេខ មិនមែន `,` ទេ។',
    ),
    fillBlank(
      'បំពេញឈ្មោះ property សម្រាប់គម្លាតខាងក្នុងប្រអប់៖ `________: 1rem;`',
      ['padding', 'Padding', 'PADDING'],
      '`padding` នៅរវាងខ្លឹមសារ និងស៊ុម។',
    ),
  ],
});
