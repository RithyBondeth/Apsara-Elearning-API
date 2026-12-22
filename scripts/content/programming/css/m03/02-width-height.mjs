import {
  code,
  fillBlank,
  lesson,
  mc,
  playCss,
  table,
  trueFalse,
} from '../helpers.mjs';

export const CSS_WIDTH_HEIGHT = lesson({
  title: 'ទទឹង កម្ពស់ និង box-sizing',
  slug: 'css-width-height',
  minutes: 45,
  objectives: [
    'គណនាទទឹងពិតរបស់ប្រអប់។',
    'ប្រើ `box-sizing: border-box` និង `max-width`។',
    'ដាក់ប្រអប់នៅកណ្ដាលទំព័រ។',
  ],
  body: `
## ធម្មតា ប្រអប់លាតពេញ

ធាតុដូចជា \`div\`, \`p\` និង \`h1\` លាតពេញទទឹងដែលមាន។ កម្ពស់របស់វាធំល្មមនឹងខ្លឹមសារ។ ភាគច្រើន នេះជាអ្វីដែលយើងចង់បាន។

ប្រើ \`width\` ពេលចង់កំណត់ទទឹងខ្លួនឯង។

## ល្បិចដែលធ្វើឲ្យគ្រប់គ្នាច្រឡំ

តើប្រអប់នេះទទឹងប៉ុន្មាន?

${code(
  `
.box {
  width: 200px;
  padding: 20px;
  border: 5px solid teal;
}
`,
  'css',
)}

មិនមែន \`200px\` ទេ! ធម្មតា \`width\` វាស់តែ **content**៖

${table(
  ['ផ្នែក', 'គណនា', 'សរុប'],
  [
    ['content', '200', '200'],
    ['padding ឆ្វេង និងស្ដាំ', '20 + 20', '40'],
    ['border ឆ្វេង និងស្ដាំ', '5 + 5', '10'],
    ['**ទទឹងពិត**', '200 + 40 + 10', '**250px**'],
  ],
)}

## border-box ជួយយើង

\`box-sizing: border-box\` ប្រាប់ថា៖ «\`width\` រាប់ទាំង padding និង border»។ សរសេរ \`200px\` បាន \`200px\`។

### ឧទាហរណ៍៖ width ដូចគ្នា ទំហំខុសគ្នា

${playCss(
  `
<div class="box normal">250px ពិត</div>
<div class="box better">200px ពិត</div>
`,
  `
.box {
  color: white;
  background-color: #1e3a5f;
  width: 200px;
  padding: 20px;
  border: 5px solid #ffa500;
  margin-bottom: 1rem;
}

.normal {
  box-sizing: content-box;
}

.better {
  box-sizing: border-box;
}
`,
)}

អ្នកសរសេរ CSS ស្ទើរតែទាំងអស់ដាក់ច្បាប់នេះនៅ **ខាងលើបំផុត** នៃ \`style.css\`៖

${code(
  `
* {
  box-sizing: border-box;
}
`,
  'css',
)}

\`*\` មានន័យថា «ធាតុទាំងអស់»។ ចាប់ពីពេលនេះ យើងប្រើវាជានិច្ច។

## max-width ល្អជាង width

\`width: 600px\` រឹង៖ លើទូរស័ព្ទទទឹង 375 វាហៀរចេញ ហើយអ្នកអានត្រូវអូសទៅចំហៀង។ \`max-width: 600px\` បត់បែន៖ ធំបំផុត 600 តែរួមតូចបាន។

### ឧទាហរណ៍៖ រឹង និងបត់បែន

${playCss(
  `
<div class="stiff">width: 500px</div>
<div class="flexible">max-width: 500px</div>
`,
  `
* {
  box-sizing: border-box;
}

div {
  color: white;
  padding: 1rem;
  margin-bottom: 1rem;
}

.stiff {
  background-color: #7c2d12;
  width: 500px;
}

.flexible {
  background-color: #0f766e;
  max-width: 500px;
}
`,
)}

ចុចប៊ូតុង **ទូរស័ព្ទ** ក្បែរពាក្យ **លទ្ធផល**។ ប្រអប់ទីមួយហៀរចេញ។ ប្រអប់ទីពីរសមនឹងអេក្រង់។

## ដាក់នៅកណ្ដាល

\`text-align: center\` ដាក់ **អក្សរ** នៅកណ្ដាល។ ដើម្បីដាក់ **ប្រអប់** នៅកណ្ដាល ប្រើ \`margin\` ដែលមាន \`auto\`៖

${code(
  `
main {
  max-width: 40rem;
  margin: 0 auto;
}
`,
  'css',
)}

\`auto\` ចែកចន្លោះដែលនៅសល់ឲ្យឆ្វេង និងស្ដាំស្មើគ្នា។ វាត្រូវការ \`width\` ឬ \`max-width\`៖ បើប្រអប់លាតពេញ គ្មានចន្លោះសល់ទេ។

### ឧទាហរណ៍៖ ទំព័រនៅកណ្ដាល

${playCss(
  `
<main>
  <h1>កំណត់ហេតុរបស់ខ្ញុំ</h1>
  <p>ថ្ងៃនេះ ខ្ញុំបានជិះកង់ទៅមាត់ទន្លេជាមួយបងប្រុស។ យើងបានឃើញទូកនេសាទជាច្រើន។</p>
</main>
`,
  `
* {
  box-sizing: border-box;
}

body {
  background-color: #e0f2fe;
}

main {
  color: #222222;
  background-color: #ffffff;
  max-width: 25rem;
  margin: 0 auto;
  padding: 1.5rem;
}
`,
)}

## កុំកំណត់ height ឲ្យអត្ថបទ

បើអ្នកកំណត់ \`height: 100px\` តែអត្ថបទវែងជាង វាហៀរចេញក្រោមប្រអប់។ វាកើតឡើងញឹកញាប់លើទូរស័ព្ទ ព្រោះបន្ទាត់កាន់តែច្រើន។ ប្រើ \`min-height\` វិញ៖

${table(
  ['Property', 'ន័យ'],
  [
    ['`height: 100px`', '100 ជានិច្ច ទោះខ្លឹមសារធំជាង'],
    ['`min-height: 100px`', 'យ៉ាងហោច 100 ហើយធំឡើងបាន'],
  ],
)}

### ឧទាហរណ៍៖ អក្សរហៀរចេញ

${playCss(
  `
<p class="fixed">សូមយកអាវភ្លៀង ទឹកផឹក និងអាហារថ្ងៃត្រង់មកជាមួយ។ ឡានចេញដំណើរម៉ោង 6 ព្រឹក ពីមុខសាលា។</p>
<p class="growing">សូមយកអាវភ្លៀង ទឹកផឹក និងអាហារថ្ងៃត្រង់មកជាមួយ។ ឡានចេញដំណើរម៉ោង 6 ព្រឹក ពីមុខសាលា។</p>
`,
  `
p {
  color: #222222;
  background-color: #fde68a;
  width: 200px;
  line-height: 1.9;
  margin-bottom: 7rem;
}

.fixed {
  height: 60px;
}

.growing {
  min-height: 60px;
}
`,
)}

## កំហុសដែលជួបញឹកញាប់

- **ភ្លេច \`box-sizing\`** — \`width: 100%\` បូក padding ធំជាងអេក្រង់។
- **\`margin: auto\` មិនដំណើរការ** — ប្រអប់គ្មាន \`width\` ឬ \`max-width\`។
- **\`width\` ជា \`px\` ធំៗ** — ហៀរចេញលើទូរស័ព្ទ។
- **\`height\` ថេរលើអត្ថបទ** — អក្សរហៀរចេញ។
`,
  task: `
ទំព័រនេះខូចលើទូរស័ព្ទ។ កែតែ CSS៖

1. បន្ថែមច្បាប់ \`box-sizing\` សម្រាប់ធាតុទាំងអស់។
2. ធ្វើឲ្យ \`main\` ធំបំផុត \`30rem\` ហើយនៅកណ្ដាល។
3. ធ្វើឲ្យ \`.note\` ធំឡើងតាមអត្ថបទ។

ពិនិត្យលទ្ធផលទាំងទំហំទូរស័ព្ទ និងកុំព្យូទ័រ។

${playCss(
  `
<main>
  <h1>ដំណើរទៅកំពត</h1>
  <p class="note">យើងនឹងទៅមើលចម្ការម្រេច និងស្រែអំបិល។ សូមពាក់មួក និងស្បែកជើងដើរ ព្រោះថ្ងៃក្ដៅខ្លាំង ហើយផ្លូវឆ្ងាយ។</p>
</main>
`,
  `
main {
  color: #222222;
  background-color: #f0fdf4;
  width: 700px;
  padding: 1.5rem;
}

.note {
  background-color: #fde68a;
  padding: 1rem;
  height: 40px;
}
`,
)}
`,
  answer: `
${playCss(
  `
<main>
  <h1>ដំណើរទៅកំពត</h1>
  <p class="note">យើងនឹងទៅមើលចម្ការម្រេច និងស្រែអំបិល។ សូមពាក់មួក និងស្បែកជើងដើរ ព្រោះថ្ងៃក្ដៅខ្លាំង ហើយផ្លូវឆ្ងាយ។</p>
</main>
`,
  `
* {
  box-sizing: border-box;
}

main {
  color: #222222;
  background-color: #f0fdf4;
  max-width: 30rem;
  margin: 0 auto;
  padding: 1.5rem;
}

.note {
  background-color: #fde68a;
  padding: 1rem;
  min-height: 40px;
}
`,
)}

អ្នកក៏អាចលុប \`height\` ចោលបានដែរ។ កម្ពស់នឹងសមនឹងអត្ថបទដោយខ្លួនឯង។
`,
  keyPoints: [
    'ធម្មតា `width` មិនរាប់ padding និង border ទេ។',
    'ដាក់ `* { box-sizing: border-box; }` នៅខាងលើ `style.css`។',
    'ប្រើ `max-width` ដើម្បីឲ្យប្រអប់រួមតូចលើទូរស័ព្ទ។',
    '`margin: 0 auto` ជាមួយ `max-width` ដាក់ប្រអប់នៅកណ្ដាល។',
    'ប្រើ `min-height` ជំនួស `height` សម្រាប់អត្ថបទ។',
  ],
  questions: [
    mc(
      'បើគ្មាន `box-sizing` តើ `width: 100px; padding: 10px; border: 2px solid;` ទទឹងពិតប៉ុន្មាន?',
      [
        ['`124px`', true],
        ['`100px`', false],
        ['`112px`', false],
        ['`120px`', false],
      ],
      '100 + 10 + 10 + 2 + 2 = 124។',
    ),
    mc(
      'ប្រអប់ដដែល តែមាន `box-sizing: border-box`។ ទទឹងពិតប៉ុន្មាន?',
      [
        ['`100px`', true],
        ['`124px`', false],
        ['`76px`', false],
        ['`110px`', false],
      ],
      '`border-box` ធ្វើឲ្យ `width` រាប់ទាំង padding និង border។',
    ),
    mc(
      'Selector `*` ជ្រើសរើសអ្វី?',
      [
        ['ធាតុទាំងអស់', true],
        ['ធាតុទីមួយ', false],
        ['តែ `<body>`', false],
        ['ធាតុដែលមាន class', false],
      ],
      'ដូច្នេះច្បាប់ `box-sizing` មានប្រសិទ្ធភាពលើទំព័រទាំងមូល។',
    ),
    mc(
      'កូដណាដាក់ប្រអប់ `main` នៅកណ្ដាលទំព័រ?',
      [
        ['`max-width: 40rem; margin: 0 auto;`', true],
        ['`text-align: center;`', false],
        ['`margin: center;`', false],
        ['`padding: 0 auto;`', false],
      ],
      '`auto` ចែកចន្លោះដែលសល់ឲ្យស្មើគ្នា។ `padding` គ្មាន `auto` ទេ។',
    ),
    mc(
      'ហេតុអ្វី `max-width: 600px` ល្អជាង `width: 600px`?',
      [
        ['វាអាចរួមតូចលើអេក្រង់ទូរស័ព្ទ', true],
        ['វាធ្វើឲ្យប្រអប់តែងតែ 600', false],
        ['វាបន្ថែមពណ៌ផ្ទៃ', false],
        ['វាលុប padding', false],
      ],
      '`max-width` ជាកម្រិតខ្ពស់បំផុត មិនមែនទទឹងថេរទេ។',
    ),
    mc(
      'អត្ថបទហៀរចេញក្រោមប្រអប់។ មូលហេតុអ្វីទំនងជាងគេ?',
      [
        ['ប្រអប់មាន `height` ថេរ', true],
        ['ប្រអប់មាន `max-width`', false],
        ['អក្សរមានពណ៌ខុស', false],
        ['ប្រអប់មាន `margin: 0`', false],
      ],
      'លុប `height` ឬប្រើ `min-height`។',
    ),
    trueFalse(
      'ធម្មតា `<div>` លាតពេញទទឹងដែលមាន។',
      true,
      'ដូច្នេះអ្នកមិនចាំបាច់សរសេរ `width: 100%` ទេ។',
    ),
    trueFalse(
      '`text-align: center` ផ្លាស់ប្រអប់ទាំងមូលទៅកណ្ដាលទំព័រ។',
      false,
      'វាដាក់តែអក្សរនៅខាងក្នុងប្រអប់ឲ្យនៅកណ្ដាល។',
    ),
    trueFalse(
      '`min-height: 100px` អាចធំជាង `100px` បាន បើអត្ថបទវែង។',
      true,
      '`min-height` ជាកម្រិតទាបបំផុតប៉ុណ្ណោះ។',
    ),
    fillBlank(
      'បំពេញពាក្យ៖ `margin: 0 ____;` ដើម្បីដាក់ប្រអប់នៅកណ្ដាល។',
      ['auto', 'Auto', 'AUTO'],
      '`auto` ចែកចន្លោះឆ្វេង និងស្ដាំស្មើគ្នា។',
    ),
  ],
});
