import {
  code,
  fillBlank,
  lesson,
  mc,
  play,
  table,
  trueFalse,
} from '../helpers.mjs';

export const FORMS = lesson({
  title: 'ទម្រង់បែបបទដំបូង',
  slug: 'html-forms',
  minutes: 45,
  objectives: [
    'បង្កើតទម្រង់ដោយ `<form>` `<label>` `<input>` និង `<button>`។',
    'ភ្ជាប់ `<label>` ទៅប្រអប់ដោយ `for` និង `id`។',
    'ពន្យល់ថា `name` និង `action` ធ្វើអ្វី។',
  ],
  body: `
## ទម្រង់នៅគ្រប់ទីកន្លែង

ពេលអ្នកស្វែងរក ចុះឈ្មោះ ឬផ្ញើសារ អ្នកកំពុងប្រើ **ទម្រង់** (form)។ វាដូចក្រដាសបំពេញព័ត៌មាននៅសាលា៖ មានសំណួរ កន្លែងសរសេរ ហើយចុងក្រោយយកទៅប្រគល់។

## ទម្រង់សាមញ្ញបំផុត

${play(`
<form action="thanks.html">
  <p>
    <label for="fullname">ឈ្មោះ៖</label>
    <input type="text" id="fullname" name="fullname">
  </p>
  <button>ផ្ញើ</button>
</form>
`)}

វាយឈ្មោះ រួចចុច **ផ្ញើ**។ អ្នកនឹងទៅដល់ទំព័រ \`thanks.html\`។ មើលរបារ **លទ្ធផល (Result)**៖ វាបង្ហាញអាសយដ្ឋាន \`thanks.html?fullname=...\` ជាមួយឈ្មោះដែលអ្នកបានវាយ។ ចុច **ដំណើរការ (Run)** ដើម្បីត្រឡប់មកវិញ។

${table(
  ['ផ្នែក', 'តួនាទី'],
  [
    ['`<form>`', 'រុំទម្រង់ទាំងមូល'],
    ['`action`', 'ទំព័រដែលទទួលព័ត៌មាន'],
    ['`<label>`', 'សំណួរ ឬឈ្មោះប្រអប់'],
    ['`<input>`', 'ប្រអប់សម្រាប់បំពេញ (គ្មាន tag បិទ)'],
    ['`<button>`', 'ប៊ូតុងផ្ញើ'],
  ],
)}

## \`<label>\` ភ្ជាប់ដោយ \`for\` និង \`id\`

តម្លៃរបស់ \`for\` ត្រូវ **ដូច** \`id\` របស់ប្រអប់៖

${code(`
<label for="village">ភូមិ៖</label>
<input type="text" id="village" name="village">
`)}

ពេលភ្ជាប់ត្រូវ៖

- ចុចលើអក្សរ «ភូមិ» ទស្សន៍ទ្រនិចនឹងចូលប្រអប់។ វាងាយចុចលើទូរស័ព្ទ។
- កម្មវិធីអានអេក្រង់អាន «ភូមិ» ពេលអ្នកប្រើចូលប្រអប់។

សាកចុចលើអក្សរទាំងពីរខាងក្រោម។ មួយណាដំណើរការ?

${play(`
<p>
  <label for="good">ភ្ជាប់ត្រឹមត្រូវ</label>
  <input type="text" id="good">
</p>
<p>
  <label for="wrong">ភ្ជាប់ខុស</label>
  <input type="text" id="other">
</p>
`)}

កែ \`for="wrong"\` ឲ្យដំណើរការ។

## \`name\` ជាស្លាកព័ត៌មាន

ពេលផ្ញើ browser ផ្ញើព័ត៌មានជាគូ \`name=តម្លៃ\`។ **បើគ្មាន \`name\` ប្រអប់នោះមិនត្រូវបានផ្ញើទេ។**

### ឧទាហរណ៍៖ ប្រអប់ពីរ

${play(`
<form action="thanks.html">
  <p>
    <label for="student">ឈ្មោះសិស្ស៖</label>
    <input type="text" id="student" name="student" value="សុភា">
  </p>
  <p>
    <label for="grade">ថ្នាក់៖</label>
    <input type="text" id="grade" name="grade" value="១០">
  </p>
  <button>ផ្ញើ</button>
</form>
`)}

ចុច **ផ្ញើ** អ្នកឃើញ \`student=សុភា&grade=១០\`។ សញ្ញា \`&\` ញែកគូនីមួយៗ។ ឥឡូវលុប \`name="grade"\` រួចសាកម្ដងទៀត។ ថ្នាក់បាត់!

${table(
  ['Attribute', 'សម្រាប់អ្នកណា?'],
  [
    ['`id`', 'ភ្ជាប់ជាមួយ `<label>` ក្នុងទំព័រ'],
    ['`name`', 'ដាក់ឈ្មោះឲ្យព័ត៌មានពេលផ្ញើ'],
    ['`value`', 'តម្លៃដែលមានស្រាប់ក្នុងប្រអប់'],
  ],
)}

## \`placeholder\` មិនជំនួស \`<label>\` ទេ

\`placeholder\` បង្ហាញឧទាហរណ៍ពណ៌ស្រាលក្នុងប្រអប់៖

${play(`
<label for="school">សាលា៖</label>
<input type="text" id="school" name="school" placeholder="វិទ្យាល័យព្រះស៊ីសុវត្ថិ">
`)}

វាបាត់ពេលចាប់ផ្ដើមវាយ។ បើគ្មាន \`<label>\` អ្នកប្រើអាចភ្លេចថាប្រអប់នោះសម្រាប់អ្វី។ ដូច្នេះដាក់ \`<label>\` ជានិច្ច។

## អត្ថបទវែង៖ \`<textarea>\`

\`<input>\` មានតែមួយបន្ទាត់។ សម្រាប់សារវែង ប្រើ \`<textarea>\` ដែល **មាន** tag បិទ៖

${play(`
<form action="thanks.html">
  <p><label for="message">សាររបស់អ្នក៖</label></p>
  <p><textarea id="message" name="message" rows="4" cols="30"></textarea></p>
  <button>ផ្ញើសារ</button>
</form>
`)}

\`rows\` កំណត់កម្ពស់គិតជាបន្ទាត់ ហើយ \`cols\` កំណត់ទទឹង។

## កំហុសដែលជួបញឹកញាប់

- **ភ្លេច \`name\`** — ទម្រង់មើលទៅល្អ តែព័ត៌មានមិនត្រូវបានផ្ញើ។
- **\`for\` និង \`id\` មិនដូចគ្នា** — ចុចលើអក្សរមិនចូលប្រអប់។
- **\`id\` ដូចគ្នាពីរដង** — \`<label>\` ភ្ជាប់តែទៅប្រអប់ដំបូង។
- **ដាក់ \`<button>\` ក្រៅ \`<form>\`** — ចុចហើយគ្មានអ្វីកើតឡើង។
- **ប្រើតែ \`placeholder\`** — ត្រូវមាន \`<label>\` ជានិច្ច។
`,
  task: `
បង្កើតទម្រង់ចុះឈ្មោះក្លឹបអាន៖

1. ប្រអប់ «ឈ្មោះ» និង «សៀវភៅដែលចូលចិត្ត»។
2. ប្រអប់ធំ «ហេតុអ្វីចង់ចូលក្លឹប?»។
3. ប៊ូតុង «ចុះឈ្មោះ» ដែលផ្ញើទៅ \`thanks.html\`។

ប្រអប់គ្រប់មួយត្រូវមាន \`<label>\` \`id\` និង \`name\`។ សាកផ្ញើ រួចពិនិត្យថាព័ត៌មានទាំងបីបង្ហាញក្នុងអាសយដ្ឋាន។

${play(`
<h1>ក្លឹបអាន</h1>
<form action="thanks.html">

</form>
`)}
`,
  answer: `
បើព័ត៌មានណាមួយបាត់ពីអាសយដ្ឋាន ពិនិត្យ \`name\` របស់វា។

${play(`
<h1>ក្លឹបអាន</h1>
<form action="thanks.html">
  <p>
    <label for="fullname">ឈ្មោះ៖</label>
    <input type="text" id="fullname" name="fullname">
  </p>
  <p>
    <label for="book">សៀវភៅដែលចូលចិត្ត៖</label>
    <input type="text" id="book" name="book">
  </p>
  <p><label for="reason">ហេតុអ្វីចង់ចូលក្លឹប?</label></p>
  <p><textarea id="reason" name="reason" rows="4" cols="30"></textarea></p>
  <button>ចុះឈ្មោះ</button>
</form>
`)}
`,
  keyPoints: [
    '`<form action="...">` រុំទម្រង់ ហើយប្រាប់ថាផ្ញើទៅណា។',
    '`for` របស់ `<label>` ត្រូវដូច `id` របស់ប្រអប់។',
    'គ្មាន `name` គ្មានការផ្ញើ។',
    '`<textarea>` សម្រាប់អត្ថបទច្រើនបន្ទាត់។',
    '`placeholder` ជាឧទាហរណ៍ មិនជំនួស `<label>` ទេ។',
  ],
  questions: [
    mc(
      'Attribute ណាប្រាប់ថាទម្រង់ត្រូវផ្ញើទៅទំព័រណា?',
      [
        ['`action`', true],
        ['`name`', false],
        ['`for`', false],
        ['`src`', false],
      ],
      '`action` ផ្ទុកអាសយដ្ឋានដែលទទួលព័ត៌មាន។',
    ),
    mc(
      'ប្រអប់មាន `id="phone"`។ `<label>` មួយណាភ្ជាប់ត្រឹមត្រូវ?',
      [
        ['`<label for="phone">`', true],
        ['`<label id="phone">`', false],
        ['`<label name="phone">`', false],
        ['`<label href="#phone">`', false],
      ],
      '`for` ត្រូវដូច `id` របស់ប្រអប់។',
    ),
    mc(
      'សិស្សបំពេញប្រអប់ «ថ្នាក់» តែព័ត៌មាននោះមិនត្រូវបានផ្ញើ។ មូលហេតុទំនងបំផុតជាអ្វី?',
      [
        ['ប្រអប់គ្មាន `name`', true],
        ['ប្រអប់គ្មាន `placeholder`', false],
        ['ប្រអប់គ្មាន `value`', false],
        ['ទំព័រគ្មាន `<h1>`', false],
      ],
      'Browser ផ្ញើតែប្រអប់ដែលមាន `name`។',
    ),
    mc(
      'Tag ណាសមបំផុតសម្រាប់សារវែងច្រើនបន្ទាត់?',
      [
        ['`<textarea>`', true],
        ['`<input>`', false],
        ['`<label>`', false],
        ['`<button>`', false],
      ],
      '`<input>` មានតែមួយបន្ទាត់។',
    ),
    mc(
      'ក្រោយផ្ញើ អាសយដ្ឋានគឺ `thanks.html?city=Kampot`។ តើ `city` មកពីណា?',
      [
        ['`name` របស់ប្រអប់', true],
        ['`id` របស់ប្រអប់', false],
        ['អត្ថបទក្នុង `<label>`', false],
        ['`placeholder`', false],
      ],
      'ព័ត៌មានផ្ញើជាគូ `name=តម្លៃ`។',
    ),
    mc(
      'ហេតុអ្វី `placeholder` មិនគួរជំនួស `<label>`?',
      [
        ['វាបាត់ពេលអ្នកប្រើចាប់ផ្ដើមវាយ', true],
        ['វាមិនស្គាល់អក្សរខ្មែរ', false],
        ['វាធ្វើឲ្យទម្រង់ផ្ញើពីរដង', false],
        ['វាប្រើបានតែក្នុង `<textarea>`', false],
      ],
      'អ្នកប្រើអាចភ្លេចថាប្រអប់នោះសម្រាប់អ្វី។',
    ),
    trueFalse(
      'ចុចលើអក្សររបស់ `<label>` ដែលភ្ជាប់ត្រឹមត្រូវ នឹងនាំចូលប្រអប់។',
      true,
      'វាជួយអ្នកប្រើទូរស័ព្ទ ព្រោះកន្លែងចុចធំជាងមុន។',
    ),
    trueFalse(
      '`<input>` ត្រូវការ tag បិទ `</input>`។',
      false,
      '`<input>` ជា tag ទទេ ដូច `<img>` និង `<br>`។',
    ),
    trueFalse(
      '`id` និង `name` មានតួនាទីដូចគ្នា។',
      false,
      '`id` ភ្ជាប់ជាមួយ `<label>` ហើយ `name` ដាក់ឈ្មោះព័ត៌មានពេលផ្ញើ។',
    ),
    fillBlank(
      'បំពេញ attribute ឲ្យភ្ជាប់គ្នា៖ `<label ______="age">អាយុ</label> <input id="age">`',
      ['for', 'FOR', 'For'],
      '`for` ចង្អុលទៅ `id` របស់ប្រអប់។',
    ),
  ],
});
