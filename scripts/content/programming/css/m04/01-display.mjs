import {
  code,
  fillBlank,
  lesson,
  mc,
  playCss,
  table,
  trueFalse,
} from '../helpers.mjs';

export const CSS_DISPLAY = lesson({
  title: 'display៖ block, inline និង none',
  slug: 'css-display',
  minutes: 40,
  objectives: [
    'បែងចែកធាតុ block និង inline។',
    'ប្រើ `inline-block` ដើម្បីធ្វើតំណឲ្យដូចប៊ូតុង។',
    'លាក់ធាតុដោយ `display: none` ឲ្យត្រូវពេល។',
  ],
  body: `
## ហេតុអ្វីធាតុខ្លះចុះបន្ទាត់ ខ្លះមិនចុះ?

សរសេរកថាខណ្ឌពីរ វានៅលើគ្នា។ សរសេរតំណពីរ វានៅក្បែរគ្នា។ នេះអាស្រ័យលើ \`display\`៖

- **block** ដូចជាប្រអប់ធំលើធ្នើ៖ មួយប្រអប់មួយជាន់។
- **inline** ដូចជាពាក្យក្នុងប្រយោគ៖ ហូរបន្តគ្នាក្នុងបន្ទាត់។

${table(
  ['', 'block', 'inline'],
  [
    ['ចាប់ផ្ដើមបន្ទាត់ថ្មី', 'បាទ', 'ទេ'],
    ['ទទឹង', 'លាតពេញ', 'ល្មមនឹងខ្លឹមសារ'],
    ['`width` និង `height`', 'ដំណើរការ', '**មិនដំណើរការ**'],
    ['ឧទាហរណ៍', '`h1` `p` `div` `ul`', '`a` `span` `strong`'],
  ],
)}

\`<span>\` ជា tag ដែលគ្មានន័យពិសេស។ វាដូច \`<div>\` តែជា inline៖ ប្រើសម្រាប់តុបតែងពាក្យពីរបីក្នុងប្រយោគ។

### ឧទាហរណ៍៖ block និង inline

${playCss(
  `
<div>block ទីមួយ</div>
<div>block ទីពីរ</div>
<p>ខ្ញុំចូលចិត្ត <span>ស្វាយ</span> និង <span>ធុរេន</span> ណាស់។</p>
`,
  `
div {
  color: white;
  background-color: #0f766e;
  margin-bottom: 0.5rem;
}

span {
  color: #222222;
  background-color: #fde68a;
  width: 200px;
}
`,
)}

\`width: 200px\` គ្មានប្រសិទ្ធភាពលើ \`span\` ទេ ព្រោះវាជា inline។

## ប្ដូរ display

អ្នកអាចប្ដូរប្រភេទដោយខ្លួនឯង៖

${code(
  `
a {
  display: block;
}
`,
  'css',
)}

វាប្ដូរតែ **រូបរាង**។ ន័យ HTML នៅដដែល៖ តំណនៅតែជាតំណ។

## inline-block៖ យកល្អទាំងពីរ

\`inline-block\` នៅក្នុងបន្ទាត់ដូច inline តែទទួល \`width\` \`padding\` និង \`margin\` ពេញលេញដូច block។ វាសមបំផុតសម្រាប់តំណដែលមើលទៅដូចប៊ូតុង៖

### ឧទាហរណ៍៖ តំណដូចប៊ូតុង

${playCss(
  `
<p>ចង់ចូលរួមជាមួយក្លឹបរបាំទេ?</p>
<a class="plain" href="contact.html">inline</a>
<p>បន្ទាត់ខាងក្រោម</p>
<a class="button" href="contact.html">inline-block</a>
<p>បន្ទាត់ខាងក្រោម</p>
`,
  `
p {
  background-color: #e0f2fe;
  color: #222222;
  margin: 0;
}

a {
  color: white;
  background-color: #7c2d12;
  padding: 1rem 1.5rem;
  border-radius: 8px;
}

.plain {
  display: inline;
}

.button {
  display: inline-block;
}
`,
)}

តំណទីមួយ **ជាន់** លើកថាខណ្ឌជុំវិញ ព្រោះ padding លើ-ក្រោមរបស់ inline មិនរុញធាតុផ្សេងទេ។ តំណទីពីរមានកន្លែងរបស់វាផ្ទាល់។

## លាក់ធាតុ

${table(
  ['កូដ', 'មើលឃើញ?', 'នៅមានកន្លែង?'],
  [
    ['`display: none`', 'ទេ', 'ទេ ដូចជាមិនធ្លាប់មាន'],
    ['`visibility: hidden`', 'ទេ', 'បាទ ទុកចន្លោះទទេ'],
  ],
)}

### ឧទាហរណ៍៖ លាក់ពីរបែប

${playCss(
  `
<p>ទីមួយ</p>
<p class="gone">ទីពីរ (none)</p>
<p>ទីបី</p>
<p class="invisible">ទីបួន (hidden)</p>
<p>ទីប្រាំ</p>
`,
  `
p {
  color: white;
  background-color: #1e3a5f;
  padding: 0.5rem;
  margin: 0 0 0.5rem;
}

.gone {
  display: none;
}

.invisible {
  visibility: hidden;
}
`,
)}

កម្មវិធីអានអេក្រង់ក៏មិនអានធាតុទាំងពីរប្រភេទនេះដែរ។ ហើយចងចាំ៖ អ្វីដែលលាក់ដោយ CSS **នៅតែមាន** ក្នុងកូដ HTML។ កុំលាក់ពាក្យសម្ងាត់ ឬចម្លើយប្រឡងបែបនេះ!

## កំហុសដែលជួបញឹកញាប់

- **\`width\` លើ \`span\` ឬ \`a\`** — ប្ដូរទៅ \`inline-block\` ឬ \`block\` សិន។
- **ចន្លោះតូចក្រោមរូប** — \`<img>\` ជា inline ដូច្នេះវាទុកកន្លែងសម្រាប់ជើងអក្សរ។ ប្រើ \`img { display: block; }\`។
- **ប្រើ \`<div>\` ក្នុងប្រយោគ** — ប្រើ \`<span>\` វិញ។
- **ប្រើ \`<br>\` ច្រើន** ដើម្បីរៀបទំព័រ — ប្រើ \`display\` វិញ។
`,
  task: `
កែតែ CSS៖

1. ធ្វើឲ្យតំណ \`.button\` ដូចប៊ូតុង៖ padding \`0.75rem 1.5rem\` ជ្រុងមូល \`8px\` ហើយមិនជាន់អត្ថបទ។
2. ធ្វើឲ្យ \`.label\` មានទទឹង \`100px\` ពិតប្រាកដ។
3. លាក់ \`.old\` ដោយមិនទុកចន្លោះ។

${playCss(
  `
<h1>បណ្ណាល័យចល័ត</h1>
<p><span class="label">ពេលវេលា៖</span> ថ្ងៃអង្គារ ម៉ោង 3</p>
<p><span class="label">ទីកន្លែង៖</span> មុខវត្ត</p>
<p class="old">ពេលវេលាចាស់៖ ថ្ងៃច័ន្ទ</p>
<a class="button" href="contact.html">ខ្ចីសៀវភៅ</a>
<p>សូមនាំកាតសិស្សមកជាមួយ។</p>
`,
  `
.label {
  font-weight: 700;
}

.button {
  color: white;
  background-color: #0f766e;
}
`,
)}
`,
  answer: `
${playCss(
  `
<h1>បណ្ណាល័យចល័ត</h1>
<p><span class="label">ពេលវេលា៖</span> ថ្ងៃអង្គារ ម៉ោង 3</p>
<p><span class="label">ទីកន្លែង៖</span> មុខវត្ត</p>
<p class="old">ពេលវេលាចាស់៖ ថ្ងៃច័ន្ទ</p>
<a class="button" href="contact.html">ខ្ចីសៀវភៅ</a>
<p>សូមនាំកាតសិស្សមកជាមួយ។</p>
`,
  `
.label {
  font-weight: 700;
  display: inline-block;
  width: 100px;
}

.button {
  color: white;
  background-color: #0f766e;
  display: inline-block;
  padding: 0.75rem 1.5rem;
  border-radius: 8px;
}

.old {
  display: none;
}
`,
)}

ឥឡូវពេលវេលា និងទីកន្លែងត្រង់ជួរគ្នា ព្រោះ \`.label\` ទាំងពីរមានទទឹងស្មើគ្នា។
`,
  keyPoints: [
    'Block ចាប់ផ្ដើមបន្ទាត់ថ្មី ហើយលាតពេញ។ Inline ហូរក្នុងបន្ទាត់។',
    '`width` និង `height` មិនដំណើរការលើ inline ដូចជា `span` និង `a`។',
    '`inline-block` សមសម្រាប់តំណដូចប៊ូតុង។',
    '`display: none` លាក់ធាតុ ហើយមិនទុកចន្លោះ។',
    'អ្វីដែលលាក់ដោយ CSS នៅតែមើលឃើញក្នុងកូដ HTML។',
  ],
  questions: [
    mc(
      'ធាតុណាជា block ពីដើម?',
      [
        ['`<p>`', true],
        ['`<a>`', false],
        ['`<span>`', false],
        ['`<strong>`', false],
      ],
      '`<p>` ចាប់ផ្ដើមបន្ទាត់ថ្មី ហើយលាតពេញទទឹង។',
    ),
    mc(
      '`span { width: 300px; }` មិនដំណើរការ។ ហេតុអ្វី?',
      [
        ['`span` ជា inline', true],
        ['`300px` ធំពេក', false],
        ['`span` គ្មាន class', false],
        ['ត្រូវប្រើ `rem`', false],
      ],
      'ធាតុ inline មិនទទួល `width` ទេ។ ប្ដូរ `display` សិន។',
    ),
    mc(
      '`display` ណាសមបំផុតសម្រាប់តំណដូចប៊ូតុងក្នុងបន្ទាត់?',
      [
        ['`inline-block`', true],
        ['`inline`', false],
        ['`none`', false],
        ['`hidden`', false],
      ],
      'វានៅក្នុងបន្ទាត់ ហើយ padding មិនជាន់ធាតុផ្សេង។',
    ),
    mc(
      'កូដណាលាក់ធាតុ ដោយ **មិនទុក** ចន្លោះ?',
      [
        ['`display: none;`', true],
        ['`visibility: hidden;`', false],
        ['`color: white;`', false],
        ['`display: block;`', false],
      ],
      '`visibility: hidden` លាក់ដែរ តែទុកចន្លោះទទេ។',
    ),
    mc(
      'Tag ណាល្អបំផុតដើម្បីតុបតែងពាក្យមួយក្នុងប្រយោគ ដោយគ្មានន័យពិសេស?',
      [
        ['`<span>`', true],
        ['`<div>`', false],
        ['`<h1>`', false],
        ['`<br>`', false],
      ],
      '`<span>` ជា inline ដូច្នេះប្រយោគមិនដាច់បន្ទាត់។',
    ),
    mc(
      'មានចន្លោះតូចនៅក្រោមរូបភាព។ កូដណាដោះស្រាយ?',
      [
        ['`img { display: block; }`', true],
        ['`img { display: none; }`', false],
        ['`img { color: white; }`', false],
        ['`img { display: inline; }`', false],
      ],
      'រូបជា inline ពីដើម ដូច្នេះវាទុកកន្លែងសម្រាប់ជើងអក្សរ។',
    ),
    trueFalse(
      'ប្ដូរ `display` របស់ `<a>` ទៅ `block` ធ្វើឲ្យវាលែងជាតំណ។',
      false,
      '`display` ប្ដូរតែរូបរាង មិនមែនន័យទេ។',
    ),
    trueFalse(
      'អត្ថបទដែលលាក់ដោយ `display: none` គ្មានអ្នកណាអាចរកឃើញទេ។',
      false,
      'វានៅតែមានក្នុងកូដ HTML ដែលអ្នកណាក៏មើលបាន។',
    ),
    trueFalse(
      '`div` ពីរជាប់គ្នា នៅលើគ្នាពីដើម។',
      true,
      '`div` ជា block ដូច្នេះវានីមួយៗចាប់ផ្ដើមបន្ទាត់ថ្មី។',
    ),
    fillBlank(
      'បំពេញពាក្យដើម្បីលាក់ធាតុទាំងស្រុង៖ `display: ______;`',
      ['none', 'None', 'NONE'],
      '`none` ដកធាតុចេញពីទំព័រដែលមើលឃើញ។',
    ),
  ],
});
