import {
  code,
  fillBlank,
  lesson,
  mc,
  playCss,
  table,
  trueFalse,
} from '../helpers.mjs';

export const CSS_FORMS_TABLES = lesson({
  title: 'ទម្រង់បំពេញ និងតារាងស្អាត',
  slug: 'css-forms-tables',
  minutes: 45,
  objectives: [
    'តុបតែងប្រអប់បំពេញឲ្យងាយប្រើលើទូរស័ព្ទ។',
    'បង្ហាញកន្លែងដែលបំពេញខុស។',
    'ធ្វើឲ្យតារាងងាយអានជួរៗ។',
  ],
  body: `
## ទម្រង់ដើមពិបាកប្រើ

ក្នុងវគ្គ HTML អ្នកបានបង្កើតទម្រង់បំពេញ។ វាដំណើរការ តែប្រអប់តូច ហើយមិនត្រង់គ្នា។ CSS បន្តិចបន្តួចជួយបានច្រើន។

## ច្បាប់បីសម្រាប់ទម្រង់

1. **Label នៅលើប្រអប់** — ងាយអាន ហើយសមនឹងទូរស័ព្ទ។
2. **ប្រអប់ពេញទទឹង** — \`width: 100%\` ជាមួយ \`box-sizing: border-box\`។
3. **អក្សរយ៉ាងហោច 16px** — លើ iPhone ប្រអប់ដែលអក្សរតូចជាងនេះ ធ្វើឲ្យទំព័រពង្រីកដោយខ្លួនឯងពេលចុច។

### ឧទាហរណ៍៖ ទម្រង់ចុះឈ្មោះ

${playCss(
  `
<form action="thanks.html">
  <label for="name">ឈ្មោះពេញ</label>
  <input type="text" id="name" name="name">

  <label for="class">ថ្នាក់</label>
  <select id="class" name="class">
    <option>ថ្នាក់ទី 7</option>
    <option>ថ្នាក់ទី 8</option>
    <option>ថ្នាក់ទី 9</option>
  </select>

  <label for="why">ហេតុអ្វីចង់ចូលរួម?</label>
  <textarea id="why" name="why" rows="3"></textarea>

  <button>ផ្ញើ</button>
</form>
`,
  `
* {
  box-sizing: border-box;
}

form {
  color: #222222;
  background-color: #f0fdf4;
  max-width: 26rem;
  margin: 0 auto;
  padding: 1.5rem;
  border-radius: 12px;
}

label {
  display: block;
  font-weight: 700;
  margin-bottom: 0.25rem;
}

input,
select,
textarea {
  color: #222222;
  background-color: white;
  width: 100%;
  margin-bottom: 1rem;
  padding: 0.75rem;
  border: 1px solid #64748b;
  border-radius: 8px;
  font: inherit;
}

button {
  color: white;
  background-color: #0f766e;
  width: 100%;
  padding: 0.75rem;
  border: none;
  border-radius: 8px;
  font: inherit;
  cursor: pointer;
}
`,
)}

\`,\` រវាង selector មានន័យថា «និង»៖ ច្បាប់តែមួយសម្រាប់ធាតុបីប្រភេទ។

\`font: inherit\` ត្រូវការនៅទីនេះដែរ ព្រោះប្រអប់បំពេញ ដូច \`<button>\` មិនទទួលពុម្ពអក្សរពីទំព័រទេ។

## បង្ហាញថាកំពុងបំពេញប្រអប់ណា

${code(
  `
input:focus-visible {
  outline: 3px solid #0f766e;
  border-color: #0f766e;
}
`,
  'css',
)}

ប្រអប់អត្ថបទបង្ហាញ \`:focus-visible\` ទោះចុចដោយ mouse ព្រោះអ្នកត្រូវដឹងថានឹងវាយនៅណា។

## បង្ហាញកំហុស

\`:user-invalid\` ដំណើរការពេលអ្នកប្រើ **បានបំពេញរួច** ហើយខុស។ មុនពេលនោះ វានៅស្ងៀម។

### ឧទាហរណ៍៖ សាកវាយអ៊ីមែលខុស

${playCss(
  `
<form action="thanks.html">
  <label for="email">អ៊ីមែល (ត្រូវបំពេញ)</label>
  <input type="email" id="email" name="email" required>
  <p class="error">សូមពិនិត្យអ៊ីមែល។ ឧទាហរណ៍៖ dara@example.com</p>
  <button>ផ្ញើ</button>
</form>
`,
  `
form {
  color: #222222;
  background-color: white;
  padding: 1rem;
}

label {
  display: block;
}

input {
  color: #222222;
  background-color: white;
  border: 2px solid #64748b;
  padding: 0.75rem;
  font: inherit;
}

.error {
  color: #b91c1c;
  display: none;
}

input:user-invalid {
  border-color: #b91c1c;
}

input:user-invalid + .error {
  display: block;
}
`,
)}

វាយ \`dara\` រួចចុចកន្លែងផ្សេង។ ស៊ុមក្រហម ហើយសារបង្ហាញ។ សញ្ញា \`+\` មានន័យថា «ធាតុដែលនៅ **បន្ទាប់ភ្លាម**»។

កុំប្រើតែពណ៌ក្រហម។ **ពាក្យ** ប្រាប់ពីរបៀបកែ។

## តារាង

${table(
  ['កូដ', 'ធ្វើអ្វី?'],
  [
    ['`border-collapse: collapse`', 'រួមស៊ុមពីរជាន់ជាមួយ'],
    ['`text-align: left`', 'តម្រឹមឆ្វេង (`th` នៅកណ្ដាលពីដើម)'],
    ['`tr:nth-child(even)`', 'ជ្រើសជួរគូ 2, 4, 6…'],
  ],
)}

### ឧទាហរណ៍៖ តារាងពិន្ទុ

${playCss(
  `
<div class="table-box">
  <table>
    <thead>
      <tr><th>ឈ្មោះ</th><th>មុខវិជ្ជា</th><th class="number">ពិន្ទុ</th></tr>
    </thead>
    <tbody>
      <tr><td>បូផា</td><td>គណិតវិទ្យា</td><td class="number">92</td></tr>
      <tr><td>វណ្ណា</td><td>រូបវិទ្យា</td><td class="number">78</td></tr>
      <tr><td>សុខា</td><td>គីមីវិទ្យា</td><td class="number">85</td></tr>
      <tr><td>ធីតា</td><td>ជីវវិទ្យា</td><td class="number">100</td></tr>
    </tbody>
  </table>
</div>
`,
  `
.table-box {
  overflow-x: auto;
}

table {
  color: #222222;
  background-color: white;
  width: 100%;
  border-collapse: collapse;
}

th,
td {
  padding: 0.75rem;
  border-bottom: 1px solid #cbd5e1;
  text-align: left;
}

thead th {
  color: white;
  background-color: #1e3a5f;
}

tbody tr:nth-child(even) {
  background-color: #f1f5f9;
}

.number {
  text-align: right;
}
`,
)}

ពណ៌ឆ្លាស់ជួយភ្នែកដើរតាមជួរ។ លេខតម្រឹមស្ដាំ ដើម្បីងាយប្រៀបធៀប។

## កំហុសដែលជួបញឹកញាប់

- **លុប \`<label>\` ហើយប្រើតែ placeholder** — ពាក្យបាត់ពេលចាប់ផ្ដើមវាយ។
- **\`width: 100%\` ហៀរចេញ** — ភ្លេច \`box-sizing: border-box\`។
- **ប្រើ \`:invalid\` ជំនួស \`:user-invalid\`** — ក្រហមតាំងពីមុនវាយ។
- **\`.number\` មិនតម្រឹម** — ដាក់វាក្រោយច្បាប់ \`th, td\`។
- **ស៊ុមក្រាស់គ្រប់ក្រឡា** — បន្ទាត់ស្ដើងខាងក្រោមគ្រប់គ្រាន់។
`,
  task: `
តុបតែងទម្រង់ និងតារាងនេះ ដោយកែតែ CSS៖

1. \`label\` នៅលើប្រអប់ ហើយដិត។
2. \`input\` ពេញទទឹង padding \`0.75rem\` ពុម្ពអក្សរដូចទំព័រ។
3. តារាង៖ ស៊ុមរួមគ្នា ពេញទទឹង ក្រឡា padding \`0.75rem\` តម្រឹមឆ្វេង។
4. ជួរគូក្នុង \`tbody\` ផ្ទៃ \`#e0f2fe\`។

${playCss(
  `
<form action="thanks.html">
  <label for="book">ចំណងជើងសៀវភៅ</label>
  <input type="text" id="book" name="book">
</form>
<table>
  <thead>
    <tr><th>សៀវភៅ</th><th>ថ្ងៃសង</th></tr>
  </thead>
  <tbody>
    <tr><td>រឿងព្រេងខ្មែរ</td><td>ថ្ងៃទី 5</td></tr>
    <tr><td>ផែនទីពិភពលោក</td><td>ថ្ងៃទី 9</td></tr>
    <tr><td>រៀនគូររូប</td><td>ថ្ងៃទី 12</td></tr>
  </tbody>
</table>
`,
  `
* {
  box-sizing: border-box;
}

body {
  color: #222222;
  background-color: white;
}

input {
  color: #222222;
  background-color: white;
  border: 1px solid #64748b;
  margin-bottom: 1.5rem;
}
`,
)}
`,
  answer: `
${playCss(
  `
<form action="thanks.html">
  <label for="book">ចំណងជើងសៀវភៅ</label>
  <input type="text" id="book" name="book">
</form>
<table>
  <thead>
    <tr><th>សៀវភៅ</th><th>ថ្ងៃសង</th></tr>
  </thead>
  <tbody>
    <tr><td>រឿងព្រេងខ្មែរ</td><td>ថ្ងៃទី 5</td></tr>
    <tr><td>ផែនទីពិភពលោក</td><td>ថ្ងៃទី 9</td></tr>
    <tr><td>រៀនគូររូប</td><td>ថ្ងៃទី 12</td></tr>
  </tbody>
</table>
`,
  `
* {
  box-sizing: border-box;
}

body {
  color: #222222;
  background-color: white;
}

label {
  display: block;
  font-weight: 700;
}

input {
  color: #222222;
  background-color: white;
  border: 1px solid #64748b;
  width: 100%;
  margin-bottom: 1.5rem;
  padding: 0.75rem;
  font: inherit;
}

table {
  width: 100%;
  border-collapse: collapse;
}

th,
td {
  padding: 0.75rem;
  text-align: left;
}

tbody tr:nth-child(even) {
  background-color: #e0f2fe;
}
`,
)}

**សម្រាប់គេហទំព័ររបស់អ្នក៖** ប្រើច្បាប់ដូចគ្នាលើទម្រង់ក្នុង \`contact.html\` របស់អ្នក។
`,
  keyPoints: [
    'ដាក់ label លើប្រអប់ ហើយឲ្យប្រអប់ពេញទទឹង។',
    'ប្រើ `font: inherit` ហើយអក្សរយ៉ាងហោច 16px។',
    '`:user-invalid` បង្ហាញកំហុសក្រោយពេលបំពេញ។',
    '`border-collapse: collapse` រួមស៊ុមតារាង។',
    '`tr:nth-child(even)` ដាក់ពណ៌ជួរគូ។',
  ],
  questions: [
    mc(
      'ហេតុអ្វី `label { display: block; }` មានប្រយោជន៍?',
      [
        ['Label នៅលើប្រអប់ ជំនួសនៅក្បែរ', true],
        ['Label បាត់ពីទំព័រ', false],
        ['Label ក្លាយជាតំណ', false],
        ['Label ផ្ញើទម្រង់', false],
      ],
      '`label` ជា inline ពីដើម។ Block ធ្វើឲ្យវាយកមួយបន្ទាត់។',
    ),
    mc(
      'អក្សរក្នុង `input` គួរយ៉ាងហោចប៉ុន្មាន ដើម្បីកុំឲ្យ iPhone ពង្រីកទំព័រ?',
      [
        ['16px', true],
        ['8px', false],
        ['12px', false],
        ['40px', false],
      ],
      '`font: inherit` ពីទំព័រដែលមាន 16px ឡើងទៅ គឺគ្រប់គ្រាន់។',
    ),
    mc(
      '`input, select { padding: 1rem; }` អនុវត្តលើអ្វី?',
      [
        ['ទាំង `input` និង `select`', true],
        ['`select` ក្នុង `input`', false],
        ['`input` ប៉ុណ្ណោះ', false],
        ['ធាតុទាំងអស់', false],
      ],
      '`,` រវាង selector មានន័យថា «និង»។',
    ),
    mc(
      '`:user-invalid` ខុសពី `:invalid` ត្រង់ណា?',
      [
        ['វារង់ចាំអ្នកប្រើបំពេញសិន', true],
        ['វាលុបអ្វីដែលវាយខុស', false],
        ['វាដំណើរការតែលើតារាង', false],
        ['វាផ្ញើអ៊ីមែល', false],
      ],
      '`:invalid` ធ្វើឲ្យប្រអប់ទទេក្រហមតាំងពីដំបូង។',
    ),
    mc(
      'កូដណារួមស៊ុមពីរជាន់ក្នុងតារាង?',
      [
        ['`border-collapse: collapse;`', true],
        ['`border: none;`', false],
        ['`gap: 0;`', false],
        ['`display: flex;`', false],
      ],
      'សរសេរវាលើ `table`។',
    ),
    mc(
      '`tr:nth-child(even)` ជ្រើសជួរណា?',
      [
        ['2, 4, 6…', true],
        ['1, 3, 5…', false],
        ['ជួរចុងក្រោយ', false],
        ['ជួរទីមួយ', false],
      ],
      '`even` មានន័យថាគូ ហើយ `odd` មានន័យថាសេស។',
    ),
    trueFalse(
      'Placeholder អាចជំនួស `<label>` បានល្អ។',
      false,
      'Placeholder បាត់ពេលចាប់ផ្ដើមវាយ។',
    ),
    trueFalse(
      'ពណ៌ក្រហមតែឯងគ្រប់គ្រាន់ដើម្បីប្រាប់ពីកំហុស។',
      false,
      'ត្រូវមានពាក្យប្រាប់ពីរបៀបកែ។',
    ),
    trueFalse(
      'លេខក្នុងតារាងងាយប្រៀបធៀបជាង ពេលតម្រឹមស្ដាំ។',
      true,
      'ខ្ទង់រាយ និងខ្ទង់ដប់នៅត្រង់គ្នា។',
    ),
    fillBlank(
      'បំពេញពាក្យដើម្បីឲ្យប្រអប់ទទួលពុម្ពអក្សរពីទំព័រ៖ `font: _______;`',
      ['inherit', 'Inherit', 'INHERIT'],
      '`inherit` មានន័យថាទទួលពីមេ។',
    ),
  ],
});
