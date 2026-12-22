import {
  code,
  fillBlank,
  lesson,
  mc,
  playCss,
  table,
  trueFalse,
} from '../helpers.mjs';

export const CSS_LINKS_BUTTONS = lesson({
  title: 'តំណ និងប៊ូតុង៖ hover និង focus',
  slug: 'css-links-buttons',
  minutes: 45,
  objectives: [
    'តុបតែងតំណ និងប៊ូតុងឲ្យមើលដឹងថាចុចបាន។',
    'ប្រើ `:hover`, `:active` និង `:focus-visible`។',
    'រក្សាទំព័រឲ្យប្រើបានដោយក្ដារចុច។',
  ],
  body: `
## ប៊ូតុងដែលឆ្លើយតប

ពេលអ្នកចុចកណ្ដឹងផ្ទះ អ្នកឮសំឡេង ហើយដឹងថាវាដំណើរការ។ ប៊ូតុងលើគេហទំព័រក៏គួរឆ្លើយតបដែរ។ CSS ធ្វើបានដោយ **pseudo-class**៖ ពាក្យក្រោយសញ្ញា \`:\` ដែលពណ៌នា **ស្ថានភាព** របស់ធាតុ។

${table(
  ['សរសេរ', 'ពេលណា?'],
  [
    ['`a:hover`', 'mouse នៅលើតំណ'],
    ['`a:active`', 'កំពុងចុច'],
    ['`a:focus-visible`', 'ជ្រើសដោយក្ដារចុច (គ្រាប់ `Tab`)'],
    ['`a:visited`', 'តំណដែលធ្លាប់បើក'],
  ],
)}

កុំដាក់ដកឃ្លាមុខ \`:\`។ សរសេរ \`a:hover\` មិនមែន \`a :hover\` ទេ។

### ឧទាហរណ៍៖ ប៊ូតុងមានស្ថានភាព

${playCss(
  `
<button class="button">ចុះឈ្មោះ</button>
<a class="button" href="contact.html">សួរព័ត៌មាន</a>
`,
  `
.button {
  color: white;
  background-color: #0f766e;
  display: inline-block;
  border: none;
  border-radius: 8px;
  padding: 0.75rem 1.5rem;
  font: inherit;
  text-decoration: none;
  cursor: pointer;
}

.button:hover {
  background-color: #115e59;
}

.button:active {
  background-color: #134e4a;
}

.button:focus-visible {
  outline: 3px solid #1e3a5f;
  outline-offset: 3px;
}
`,
)}

សាកបីយ៉ាងក្នុងលទ្ធផល៖ ដាក់ mouse លើប៊ូតុង ចុចឲ្យជាប់ រួចចុចគ្រាប់ \`Tab\`។

- \`border: none\`៖ ដកស៊ុមប្រផេះដើមរបស់ \`<button>\`។
- \`font: inherit\`៖ \`<button>\` មិនទទួលពុម្ពអក្សរពីទំព័រទេ។ បន្ទាត់នេះប្រាប់ឲ្យវាទទួល។
- \`text-decoration: none\`៖ ដកបន្ទាត់ក្រោមតំណ។
- \`outline-offset\`៖ ចន្លោះរវាងប៊ូតុង និងខ្សែ។

## ប៊ូតុង ឬតំណ?

រូបរាងអាចដូចគ្នា តែតួនាទីខុសគ្នា៖

- **ទៅទំព័រផ្សេង** → \`<a href="…">\`
- **ធ្វើអ្វីមួយ** ដូចជាផ្ញើទម្រង់ → \`<button>\`

## កុំលុប outline

អ្នកខ្លះមិនប្រើ mouse ទេ៖ ដៃឈឺ mouse ខូច ឬប្រើកម្មវិធីអានអេក្រង់។ ពួកគេចុច \`Tab\` ដើម្បីដើរពីតំណមួយទៅតំណមួយ។ ខ្សែ outline ប្រាប់ថា «អ្នកនៅទីនេះ»។

${code(
  `
/* កុំធ្វើបែបនេះ */
a:focus {
  outline: none;
}
`,
  'css',
)}

បើខ្សែដើមមិនស្អាត **ប្ដូរ** វា កុំលុបវា។ \`:focus-visible\` ល្អ ព្រោះវាបង្ហាញខ្សែសម្រាប់ក្ដារចុច តែធម្មតាមិនបង្ហាញពេលចុចប៊ូតុងដោយ mouse ទេ។

## តំណក្នុងអត្ថបទ

ទុកបន្ទាត់ក្រោមតំណដែលនៅ **ក្នុងប្រយោគ**។ បើប្រើតែពណ៌ អ្នកដែលមើលពណ៌មិនច្បាស់រកវាមិនឃើញទេ។

### ឧទាហរណ៍៖ តំណក្នុងប្រយោគ

${playCss(
  `
<p>យើងដាំដើមឈើ 40 ដើមនៅមុខសាលា។ <a href="about.html">អានរឿងពេញលេញ</a> ឬ <a href="contact.html">ចូលរួមជាមួយយើង</a>។</p>
`,
  `
p {
  color: #222222;
  background-color: #ffffff;
  padding: 1rem;
  line-height: 1.9;
}

p a {
  color: #0f766e;
  text-underline-offset: 6px;
}

p a:hover {
  color: white;
  background-color: #0f766e;
}
`,
)}

\`text-underline-offset\` រំកិលបន្ទាត់ចុះក្រោម ដើម្បីកុំឲ្យប៉ះជើងអក្សរខ្មែរ។

## ទូរស័ព្ទគ្មាន hover

ម្រាមដៃមិនអាច «នៅពីលើ» បានទេ។ កុំដាក់ព័ត៌មានសំខាន់ដែលបង្ហាញតែពេល hover។ ប៊ូតុងត្រូវមើលទៅដូចប៊ូតុង **មុន** ពេលប៉ះវា។

## កំហុសដែលជួបញឹកញាប់

- **\`a :hover\`** — មានដកឃ្លា ដូច្នេះវាជ្រើសធាតុ **ក្នុង** តំណ។
- **\`outline: none\`** — អ្នកប្រើក្ដារចុចវង្វេង។
- **ប៊ូតុងមានអក្សរខុសពុម្ព** — ភ្លេច \`font: inherit\`។
- **Hover ប្ដូរទំហំអក្សរ ឬស៊ុម** — ទំព័រលោត។ ប្ដូរពណ៌វិញ។
- **\`<div>\` ធ្វើជាប៊ូតុង** — គ្រាប់ \`Tab\` ទៅមិនដល់។
`,
  task: `
តុបតែងប៊ូតុងទាំងពីរ ដោយកែតែ CSS៖

1. \`.primary\`៖ ផ្ទៃ \`#7c2d12\` អក្សរ \`white\`។ ពេល hover ផ្ទៃ \`#9a3412\`។
2. \`.secondary\`៖ ផ្ទៃ \`white\` អក្សរ \`#7c2d12\` ស៊ុម \`2px solid #7c2d12\`។ ពេល hover ផ្ទៃ \`#fff7ed\`។
3. ទាំងពីរ៖ ពុម្ពអក្សរដូចទំព័រ គ្មានបន្ទាត់ក្រោម និងខ្សែ focus \`3px solid #1e3a5f\`។

${playCss(
  `
<h1>បរិច្ចាគសៀវភៅចាស់</h1>
<a class="button primary" href="contact.html">បរិច្ចាគ</a>
<button class="button secondary">មើលបញ្ជី</button>
`,
  `
.button {
  display: inline-block;
  border: 2px solid #7c2d12;
  border-radius: 8px;
  padding: 0.75rem 1.5rem;
}
`,
)}
`,
  answer: `
${playCss(
  `
<h1>បរិច្ចាគសៀវភៅចាស់</h1>
<a class="button primary" href="contact.html">បរិច្ចាគ</a>
<button class="button secondary">មើលបញ្ជី</button>
`,
  `
.button {
  display: inline-block;
  border: 2px solid #7c2d12;
  border-radius: 8px;
  padding: 0.75rem 1.5rem;
  font: inherit;
  text-decoration: none;
  cursor: pointer;
}

.button:focus-visible {
  outline: 3px solid #1e3a5f;
  outline-offset: 3px;
}

.primary {
  color: white;
  background-color: #7c2d12;
}

.primary:hover {
  background-color: #9a3412;
}

.secondary {
  color: #7c2d12;
  background-color: white;
}

.secondary:hover {
  background-color: #fff7ed;
}
`,
)}

អ្វីដែលដូចគ្នានៅក្នុង \`.button\`។ អ្វីដែលខុសគ្នានៅក្នុង \`.primary\` និង \`.secondary\`។ ប៊ូតុងពណ៌ពេញសម្រាប់សកម្មភាពសំខាន់ជាងគេ។
`,
  keyPoints: [
    'Pseudo-class ដូចជា `:hover` ពណ៌នាស្ថានភាពរបស់ធាតុ។',
    'ប្រើ `:focus-visible` ដើម្បីបង្ហាញខ្សែសម្រាប់អ្នកប្រើក្ដារចុច។',
    'កុំសរសេរ `outline: none` ដោយគ្មានអ្វីជំនួស។',
    'តំណទៅទំព័រផ្សេង។ ប៊ូតុងធ្វើសកម្មភាព។',
    'ទូរស័ព្ទគ្មាន hover ដូច្នេះកុំលាក់ព័ត៌មានក្នុងវា។',
  ],
  questions: [
    mc(
      'Selector ណាដំណើរការពេល mouse នៅលើប៊ូតុង?',
      [
        ['`button:hover`', true],
        ['`button :hover`', false],
        ['`button.hover`', false],
        ['`button#hover`', false],
      ],
      'សញ្ញា `:` ជាប់នឹងឈ្មោះធាតុ គ្មានដកឃ្លា។',
    ),
    mc(
      '`:focus-visible` សំខាន់បំផុតសម្រាប់អ្នកណា?',
      [
        ['អ្នកប្រើក្ដារចុច', true],
        ['អ្នកបោះពុម្ពទំព័រ', false],
        ['អ្នកសរសេរ HTML', false],
        ['អ្នកមានអេក្រង់ធំ', false],
      ],
      'វាប្រាប់ថាពួកគេនៅលើតំណ ឬប៊ូតុងណា។',
    ),
    mc(
      'ប៊ូតុងផ្ញើទម្រង់ គួរប្រើ tag ណា?',
      [
        ['`<button>`', true],
        ['`<a>`', false],
        ['`<div>`', false],
        ['`<span>`', false],
      ],
      '`<button>` សម្រាប់សកម្មភាព ហើយប្រើបានជាមួយក្ដារចុច។',
    ),
    mc(
      'អក្សរក្នុង `<button>` មានពុម្ពខុសពីទំព័រ។ ត្រូវបន្ថែមអ្វី?',
      [
        ['`font: inherit;`', true],
        ['`font: none;`', false],
        ['`color: inherit;`', false],
        ['`cursor: pointer;`', false],
      ],
      '`<button>` មិនទទួលពុម្ពអក្សរពីដើមទេ។',
    ),
    mc(
      'ការប្ដូរណាពេល hover ធ្វើឲ្យទំព័រលោត?',
      [
        ['បន្ថែមស៊ុមក្រាស់ដែលមិនធ្លាប់មាន', true],
        ['ប្ដូរពណ៌ផ្ទៃ', false],
        ['ប្ដូរពណ៌អក្សរ', false],
        ['ប្ដូរ `cursor`', false],
      ],
      'ស៊ុមថ្មីបន្ថែមទំហំ ហើយរុញធាតុជុំវិញ។',
    ),
    mc(
      'ហេតុអ្វីគួរទុកបន្ទាត់ក្រោមតំណក្នុងប្រយោគ?',
      [
        ['ដើម្បីឲ្យអ្នកដែលមើលពណ៌មិនច្បាស់រកវាឃើញ', true],
        ['ដើម្បីឲ្យតំណដំណើរការ', false],
        ['ដើម្បីឲ្យទំព័របើកលឿន', false],
        ['ព្រោះ CSS មិនអាចដកវា', false],
      ],
      'កុំប្រើតែពណ៌ដើម្បីប្រាប់អ្វីមួយ។',
    ),
    trueFalse(
      'គួរលុប outline ចេញពីតំណទាំងអស់ ដើម្បីឲ្យស្អាត។',
      false,
      'អ្នកប្រើក្ដារចុចនឹងមិនដឹងថាពួកគេនៅឯណា។',
    ),
    trueFalse(
      'អ្នកប្រើទូរស័ព្ទអាចមិនឃើញព័ត៌មានដែលបង្ហាញតែពេល hover។',
      true,
      'ម្រាមដៃមិនអាចនៅពីលើដោយមិនប៉ះបានទេ។',
    ),
    trueFalse(
      '`a :hover` និង `a:hover` មានន័យដូចគ្នា។',
      false,
      'ដកឃ្លាមានន័យថា «ធាតុខាងក្នុង» តំណ។',
    ),
    fillBlank(
      'បំពេញពាក្យសម្រាប់ពេលកំពុងចុច៖ `.button:______ { … }`',
      ['active', 'Active', 'ACTIVE'],
      '`:active` ដំណើរការតែពេលកំពុងចុច។',
    ),
  ],
});
