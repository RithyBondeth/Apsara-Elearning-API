import {
  code,
  fillBlank,
  lesson,
  mc,
  playCss,
  table,
  trueFalse,
} from '../helpers.mjs';

export const CSS_BORDERS_SHADOWS = lesson({
  title: 'ស៊ុម ជ្រុងមូល និងស្រមោល',
  slug: 'css-borders-shadows',
  minutes: 40,
  objectives: [
    'បង្កើតស៊ុមទាំងបួនខាង ឬតែម្ខាង។',
    'ធ្វើឲ្យជ្រុងមូល និងរូបរាងរង្វង់។',
    'បន្ថែមស្រមោលស្រាលៗឲ្យកាត។',
  ],
  body: `
## ស៊ុមត្រូវការបីយ៉ាង

${code('border: 2px solid teal;', 'css')}

${table(
  ['ផ្នែក', 'ឧទាហរណ៍', 'ន័យ'],
  [
    ['កម្រាស់', '`2px`', 'ខ្សែក្រាស់ប៉ុណ្ណា'],
    ['រចនាប័ទ្ម', '`solid`', 'ខ្សែរូបរាងអ្វី'],
    ['ពណ៌', '`teal`', 'ខ្សែពណ៌អ្វី'],
  ],
)}

បើភ្លេចរចនាប័ទ្ម ស៊ុម **មិនបង្ហាញទេ** ព្រោះធម្មតាវាជា \`none\`។

### ឧទាហរណ៍៖ រចនាប័ទ្មបី

${playCss(
  `
<p class="solid">solid ខ្សែជាប់</p>
<p class="dashed">dashed ខ្សែដាច់ៗ</p>
<p class="dotted">dotted ចំណុចៗ</p>
`,
  `
p {
  padding: 0.75rem;
}

.solid {
  border: 3px solid teal;
}

.dashed {
  border: 3px dashed crimson;
}

.dotted {
  border: 3px dotted orange;
}
`,
)}

## ស៊ុមតែម្ខាង

ប្រើ \`border-top\`, \`border-right\`, \`border-bottom\` ឬ \`border-left\`។ ខ្សែខាងឆ្វេងក្រាស់ ល្អសម្រាប់បន្លិចសារសំខាន់៖

${playCss(
  `
<h2>ច្បាប់បន្ទប់កុំព្យូទ័រ</h2>
<p class="tip">រក្សាទុកការងាររបស់អ្នក មុនបិទម៉ាស៊ីន។</p>
`,
  `
h2 {
  border-bottom: 2px solid #ffa500;
  padding-bottom: 0.5rem;
}

.tip {
  color: #222222;
  background-color: #e0f2fe;
  border-left: 6px solid #1e3a5f;
  padding: 1rem;
}
`,
)}

## ជ្រុងមូល

\`border-radius\` ធ្វើឲ្យជ្រុងមូល។ វាដំណើរការទោះគ្មានស៊ុមក៏ដោយ៖

- \`8px\` ដល់ \`16px\`៖ កាត និងប៊ូតុង។
- \`999px\`៖ ចុងមូលដូចថ្នាំគ្រាប់ សម្រាប់ស្លាកខ្លីៗ។
- \`50%\`៖ រង្វង់ បើទទឹង និងកម្ពស់ **ស្មើគ្នា**។

### ឧទាហរណ៍៖ បីរូបរាង

${playCss(
  `
<div class="card">កាតជ្រុងមូល</div>
<div class="pill">ថ្មី</div>
<div class="circle">A</div>
`,
  `
* {
  box-sizing: border-box;
}

div {
  color: white;
  background-color: #0f766e;
  text-align: center;
  margin-bottom: 1rem;
}

.card {
  padding: 1rem;
  border-radius: 12px;
}

.pill {
  width: 80px;
  padding: 0.25rem;
  border-radius: 999px;
}

.circle {
  width: 80px;
  height: 80px;
  line-height: 80px;
  border-radius: 50%;
}
`,
)}

ប្ដូរ \`width\` របស់ \`.circle\` ទៅ \`160px\`៖ រង្វង់ក្លាយជារាងពងមាន់។ យើងប្រើ \`line-height\` ស្មើកម្ពស់ ដើម្បីដាក់អក្សរមួយតួនៅចំកណ្ដាល។ នៅជំពូកទី 4 អ្នកនឹងរៀនវិធីងាយជាង។

## ស្រមោល

${code('box-shadow: 0 4px 12px rgb(0 0 0 / 20%);', 'css')}

${table(
  ['លេខ', 'ន័យ'],
  [
    ['`0`', 'រំកិលទៅស្ដាំ'],
    ['`4px`', 'រំកិលចុះក្រោម'],
    ['`12px`', 'ភាពព្រាល (blur) លេខធំ ព្រាលខ្លាំង'],
    ['`rgb(0 0 0 / 20%)`', 'ពណ៌ខ្មៅថ្លា'],
  ],
)}

ពន្លឺក្នុងជីវិតពិតមកពីលើ ដូច្នេះស្រមោលធ្លាក់ **ចុះក្រោម**។ ស្រមោលល្អគឺស្រាល៖ អ្នកអានមានអារម្មណ៍ថាកាតអណ្ដែត តែមិនកត់សម្គាល់ស្រមោលទេ។

### ឧទាហរណ៍៖ ខ្លាំងពេក និងល្មម

${playCss(
  `
<div class="card heavy">ស្រមោលខ្លាំងពេក</div>
<div class="card soft">ស្រមោលស្រាល</div>
`,
  `
body {
  background-color: #f1f5f9;
}

.card {
  color: #222222;
  background-color: #ffffff;
  padding: 1.25rem;
  margin: 1rem 1rem 2rem;
  border-radius: 12px;
}

.heavy {
  box-shadow: 10px 10px 0 black;
}

.soft {
  box-shadow: 0 4px 12px rgb(0 0 0 / 20%);
}
`,
)}

លើផ្ទៃងងឹត ស្រមោលខ្មៅស្ទើរមើលមិនឃើញ។ នៅទីនោះ ប្រើស៊ុមស្ដើងវិញ។

## ផ្សំទាំងអស់៖ កាតសាលា

${playCss(
  `
<div class="profile">
  <img src="images/school.jpg" alt="អគារសាលា">
  <h2>សាលាភូមិថ្មី</h2>
  <p>សិស្ស 320 នាក់ គ្រូ 14 នាក់</p>
</div>
`,
  `
* {
  box-sizing: border-box;
}

body {
  background-color: #f1f5f9;
}

.profile {
  color: #222222;
  background-color: #ffffff;
  max-width: 20rem;
  margin: 1rem auto;
  padding: 1rem;
  border-radius: 16px;
  box-shadow: 0 4px 12px rgb(0 0 0 / 20%);
}

.profile img {
  width: 100%;
  height: auto;
  border-radius: 10px;
}
`,
)}

## កំហុសដែលជួបញឹកញាប់

- **\`border: 2px teal;\`** — ខ្វះ \`solid\` ដូច្នេះស៊ុមមិនបង្ហាញ។
- **\`border-radius: 50%\` បានរាងពងមាន់** — ទទឹង និងកម្ពស់មិនស្មើគ្នា។
- **ស្រមោលខ្មៅក្រាស់** — ប្រើ \`rgb(0 0 0 / 20%)\` និង blur។
- **ស៊ុមគ្រប់កន្លែង** — ពេលខ្លះចន្លោះទទេបំបែកធាតុបានល្អជាងស៊ុម។
`,
  task: `
ធ្វើកាតប្រកាសនេះឲ្យស្អាត៖

1. \`.event\`៖ ជ្រុងមូល \`12px\` ស្រមោល \`0 4px 12px rgb(0 0 0 / 20%)\` និងស៊ុមខាងឆ្វេង \`6px solid #7c2d12\`។
2. \`.day\`៖ រង្វង់ពេញ ពណ៌ផ្ទៃ \`#7c2d12\` អក្សរ \`white\`។
3. \`h2\`៖ បន្ទាត់ដាច់ៗ \`2px\` ពណ៌ \`#ffa500\` នៅខាងក្រោម។

${playCss(
  `
<div class="event">
  <div class="day">15</div>
  <h2>ពិធីចូលឆ្នាំនៅសាលា</h2>
  <p>លេងបោះអង្គុញ ចោលឈូង និងទាញព្រ័ត្រ។</p>
</div>
`,
  `
* {
  box-sizing: border-box;
}

.event {
  color: #222222;
  background-color: #fff7ed;
  padding: 1.25rem;
}

.day {
  width: 64px;
  height: 64px;
  line-height: 64px;
  text-align: center;
}
`,
)}
`,
  answer: `
${playCss(
  `
<div class="event">
  <div class="day">15</div>
  <h2>ពិធីចូលឆ្នាំនៅសាលា</h2>
  <p>លេងបោះអង្គុញ ចោលឈូង និងទាញព្រ័ត្រ។</p>
</div>
`,
  `
* {
  box-sizing: border-box;
}

.event {
  color: #222222;
  background-color: #fff7ed;
  padding: 1.25rem;
  border-left: 6px solid #7c2d12;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgb(0 0 0 / 20%);
}

.day {
  color: white;
  background-color: #7c2d12;
  width: 64px;
  height: 64px;
  line-height: 64px;
  text-align: center;
  border-radius: 50%;
}

h2 {
  border-bottom: 2px dashed #ffa500;
}
`,
)}
`,
  keyPoints: [
    '`border` ត្រូវការកម្រាស់ រចនាប័ទ្ម និងពណ៌។',
    'ប្រើ `border-left` ឬ `border-bottom` សម្រាប់ស៊ុមតែម្ខាង។',
    '`border-radius: 50%` បានរង្វង់ បើទទឹង និងកម្ពស់ស្មើគ្នា។',
    '`box-shadow` មាន៖ ស្ដាំ ក្រោម ព្រាល និងពណ៌។',
    'ស្រមោលស្រាលមើលទៅស្អាតជាងស្រមោលខ្លាំង។',
  ],
  questions: [
    mc(
      'កូដស៊ុមណាត្រឹមត្រូវ និងបង្ហាញស៊ុម?',
      [
        ['`border: 2px solid teal;`', true],
        ['`border: 2px teal;`', false],
        ['`border: 2px, solid, teal;`', false],
        ['`border = 2px solid teal;`', false],
      ],
      'ត្រូវមានរចនាប័ទ្មដូចជា `solid` ហើយញែកដោយដកឃ្លា។',
    ),
    mc(
      'រចនាប័ទ្មណាបង្ហាញខ្សែដាច់ៗ?',
      [
        ['`dashed`', true],
        ['`solid`', false],
        ['`none`', false],
        ['`bold`', false],
      ],
      '`dashed` ជាខ្សែដាច់ៗ ហើយ `dotted` ជាចំណុចៗ។',
    ),
    mc(
      'Property ណាដាក់ស៊ុមតែខាងក្រោម?',
      [
        ['`border-bottom`', true],
        ['`border-radius`', false],
        ['`border-under`', false],
        ['`margin-bottom`', false],
      ],
      'ឈ្មោះខាងដាក់ក្រោយ `border-`។',
    ),
    mc(
      'ប្រអប់ណាក្លាយជារង្វង់ពេញ ពេលមាន `border-radius: 50%`?',
      [
        ['ទទឹង `80px` កម្ពស់ `80px`', true],
        ['ទទឹង `160px` កម្ពស់ `80px`', false],
        ['ទទឹង `80px` កម្ពស់ `40px`', false],
        ['ទទឹង `200px` កម្ពស់ `50px`', false],
      ],
      'ទទឹង និងកម្ពស់ត្រូវស្មើគ្នា។ បើមិនស្មើ បានរាងពងមាន់។',
    ),
    mc(
      'ក្នុង `box-shadow: 0 4px 12px black;` តើ `12px` ជាអ្វី?',
      [
        ['ភាពព្រាលរបស់ស្រមោល', true],
        ['រំកិលចុះក្រោម', false],
        ['រំកិលទៅស្ដាំ', false],
        ['កម្រាស់ស៊ុម', false],
      ],
      'លំដាប់គឺស្ដាំ ក្រោម រួចព្រាល។',
    ),
    mc(
      'ស្រមោលណាសមបំផុតសម្រាប់កាតស្រាលៗ?',
      [
        ['`0 4px 12px rgb(0 0 0 / 20%)`', true],
        ['`20px 20px 0 black`', false],
        ['`0 0 0 black`', false],
        ['`0 -40px 0 red`', false],
      ],
      'ពណ៌ថ្លា និង blur ធ្វើឲ្យស្រមោលទន់ភ្លន់។',
    ),
    trueFalse(
      '`border-radius` ដំណើរការតែពេលមាន `border`។',
      false,
      'វាធ្វើឲ្យជ្រុងផ្ទៃពណ៌មូលដែរ ទោះគ្មានស៊ុម។',
    ),
    trueFalse(
      'បើភ្លេចរចនាប័ទ្ម ស៊ុមមិនបង្ហាញទេ។',
      true,
      'រចនាប័ទ្មធម្មតាគឺ `none`។',
    ),
    trueFalse(
      '`box-shadow: 0 8px 10px gray;` រំកិលស្រមោលឡើងលើ។',
      false,
      'លេខទីពីរវិជ្ជមានរំកិលវាចុះក្រោម។',
    ),
    fillBlank(
      'បំពេញពាក្យសម្រាប់ខ្សែជាប់៖ `border: 1px ______ gray;`',
      ['solid', 'Solid', 'SOLID'],
      '`solid` ជាខ្សែជាប់មិនដាច់។',
    ),
  ],
});
