import {
  code,
  fillBlank,
  lesson,
  mc,
  play,
  table,
  trueFalse,
} from '../helpers.mjs';

export const FORM_CHECKING = lesson({
  title: 'ពិនិត្យទម្រង់ និងតួនាទីរបស់ server',
  slug: 'html-form-checking',
  minutes: 45,
  objectives: [
    'ប្រើ `required` `minlength` `min` `max` និង `pattern` ដើម្បីពិនិត្យព័ត៌មាន។',
    'ពន្យល់ថាហេតុអ្វីទម្រង់ត្រូវការ server។',
    'ជ្រើសរវាង GET និង POST ហើយការពារព័ត៌មានអ្នកប្រើ។',
  ],
  body: `
## ហេតុអ្វីត្រូវពិនិត្យ?

មនុស្សងាយភ្លេច និងវាយខុស។ បើប្រាប់គេភ្លាមៗ គេកែបានលឿន។ HTML អាចពិនិត្យរឿងសាមញ្ញៗ ដោយមិនបាច់សរសេរកម្មវិធី។

## កុំឲ្យទទេ៖ \`required\`

${play(`
<form action="thanks.html">
  <p>
    <label for="fullname">ឈ្មោះ (ត្រូវបំពេញ)៖</label>
    <input type="text" id="fullname" name="fullname" required>
  </p>
  <button>ផ្ញើ</button>
</form>
`)}

ចុច **ផ្ញើ** ដោយមិនវាយអ្វី។ Browser ឈប់ ហើយបង្ហាញសារ។ សារនោះប្រើភាសារបស់ browser អ្នក ដូច្នេះវាអាចជាភាសាអង់គ្លេស។

សរសេរប្រាប់ក្នុង \`<label>\` ផងថាប្រអប់ណាត្រូវបំពេញ។ កុំទុកឲ្យអ្នកប្រើដឹងតែក្រោយចុចផ្ញើ។

## ច្បាប់ពិនិត្យផ្សេងៗ

${table(
  ['Attribute', 'ពិនិត្យអ្វី?', 'ប្រើជាមួយ'],
  [
    ['`required`', 'មិនទទេ', 'ប្រអប់ភាគច្រើន'],
    ['`minlength` `maxlength`', 'ចំនួនតួអក្សរ', '`text` `<textarea>`'],
    ['`min` `max`', 'តម្លៃតូចបំផុត និងធំបំផុត', '`number` `date`'],
    ['`pattern`', 'ទម្រង់តួអក្សរជាក់លាក់', '`text` `tel`'],
    ['`type="email"`', 'មានសញ្ញា `@`', 'អ៊ីមែល'],
  ],
)}

### ឧទាហរណ៍៖ ចុះឈ្មោះប្រកួតគណិតវិទ្យា

${play(`
<form action="thanks.html">
  <p>
    <label for="student">ឈ្មោះ (យ៉ាងតិច ២ តួ)៖</label>
    <input type="text" id="student" name="student" minlength="2" required>
  </p>
  <p>
    <label for="grade">ថ្នាក់ (7 ដល់ 12)៖</label>
    <input type="number" id="grade" name="grade" min="7" max="12" required>
  </p>
  <p>
    <label for="email">អ៊ីមែល៖</label>
    <input type="email" id="email" name="email">
  </p>
  <button>ចុះឈ្មោះ</button>
</form>
`)}

សាកវាយថ្នាក់ \`15\` រួចសាកវាយអ៊ីមែលដោយគ្មាន \`@\`។ អានសារនីមួយៗ។

អ៊ីមែលមិនមាន \`required\`។ ទុកទទេបាន តែបើបំពេញ ត្រូវតែត្រឹមត្រូវ។

## លំនាំ៖ \`pattern\`

\`pattern\` ប្រាប់ទម្រង់ដែលត្រូវការ។ ឧទាហរណ៍ លេខទូរស័ព្ទ៖ ចាប់ផ្ដើមដោយ 0 រួចមានលេខ ៨ ឬ ៩ ខ្ទង់ទៀត៖

${play(`
<form action="thanks.html">
  <p>
    <label for="phone">លេខទូរស័ព្ទ (ឧ. 000123456)៖</label>
    <input type="tel" id="phone" name="phone" pattern="0[0-9]{8,9}"
      title="ចាប់ផ្ដើមដោយ 0 មាន 9 ឬ 10 ខ្ទង់ គ្មានដកឃ្លា">
  </p>
  <button>ផ្ញើ</button>
</form>
`)}

អានលំនាំ \`0[0-9]{8,9}\` ម្ដងមួយផ្នែក៖

- \`0\` — លេខសូន្យ
- \`[0-9]\` — លេខណាមួយពី 0 ដល់ 9
- \`{8,9}\` — ធ្វើឡើងវិញ 8 ឬ 9 ដង

\`title\` ពន្យល់លំនាំ ព្រោះ browser ភាគច្រើនបង្ហាញវាក្នុងសារកំហុស។ អ្នកមិនចាំបាច់ចេះ \`pattern\` ស្ទាត់ឥឡូវនេះទេ។

## ព័ត៌មានទៅណា?

HTML បង្ហាញទម្រង់ តែ **មិនអាចរក្សាទុកព័ត៌មានទេ**។ ត្រូវមានកម្មវិធីនៅលើ **server** ទទួលវា៖

1. អ្នកប្រើចុចផ្ញើ។
2. Browser ពិនិត្យច្បាប់ក្នុង HTML។
3. Browser ផ្ញើព័ត៌មានទៅអាសយដ្ឋានក្នុង \`action\`។
4. កម្មវិធីលើ server ពិនិត្យម្ដងទៀត រួចរក្សាទុក។
5. Server ផ្ញើទំព័រចម្លើយមកវិញ ដូចជា «អរគុណ!»។

ក្នុងមេរៀននេះ \`thanks.html\` គ្រាន់តែជាទំព័រធម្មតា។ គ្មានព័ត៌មានណាត្រូវបានរក្សាទុកទេ។

### ហេតុអ្វី server ត្រូវពិនិត្យម្ដងទៀត?

អ្នកណាក៏អាចបើកឧបករណ៍ក្នុង browser ហើយលុប \`required\` ចេញ។ ការពិនិត្យក្នុង HTML ជួយ **អ្នកប្រើល្អ** តែមិនអាចទប់ **អ្នកមានបំណងអាក្រក់** បានទេ។

## GET និង POST

Attribute \`method\` ប្រាប់របៀបផ្ញើ៖

${table(
  ['', 'GET', 'POST'],
  [
    [
      'ព័ត៌មាននៅណា?',
      'ក្នុងអាសយដ្ឋាន អ្នកណាក៏ឃើញ',
      'ក្នុងសំណើ មិនបង្ហាញក្នុងអាសយដ្ឋាន',
    ],
    ['សមសម្រាប់', 'ស្វែងរក ចម្រាញ់បញ្ជី', 'ចុះឈ្មោះ ចូលគណនី ផ្ញើសារ'],
    ['ចែករំលែកជាតំណ', 'បាន', 'មិនបាន'],
  ],
)}

${code(`
<form action="/register" method="post">
  ...
</form>
`)}

បើមិនសរសេរ \`method\` browser ប្រើ GET។ កុំផ្ញើពាក្យសម្ងាត់ដោយ GET ព្រោះវានឹងនៅក្នុងប្រវត្តិ browser។

> **ចំណាំ៖** កន្លែងសរសេរកូដរបស់យើងអនុញ្ញាតឲ្យផ្ញើទៅតែទំព័រសាកល្បងប៉ុណ្ណោះ។ សូមប្រើ \`action="thanks.html"\` ដោយមិនដាក់ \`method\`។

## ការពារព័ត៌មានអ្នកប្រើ

- សួរតែអ្វីដែល **ត្រូវការ**។ ក្លឹបអានមិនត្រូវការលេខអត្តសញ្ញាណប័ណ្ណទេ។
- ប្រាប់អ្នកប្រើថាអ្នកយកព័ត៌មានទៅធ្វើអ្វី។
- ទម្រង់ពិតត្រូវប្រើ \`https://\` ដើម្បីកុំឲ្យអ្នកដទៃអានព័ត៌មានពេលវាធ្វើដំណើរ។
- ពេលអ្នកបំពេញទម្រង់របស់គេ ពិនិត្យអាសយដ្ឋានគេហទំព័រមុនវាយពាក្យសម្ងាត់។

## កំហុសដែលជួបញឹកញាប់

- **សរសេរ \`required="false"\`** — ប្រអប់នៅតែត្រូវបំពេញ! Boolean attribute គ្រាន់តែមាន គឺបើក។ លុបវាចេញ បើមិនចង់បាន។
- **ប្រើ \`min\` លើ \`text\`** — គ្មានប្រសិទ្ធភាព។ ប្រើ \`minlength\` សម្រាប់អក្សរ។
- **ច្បាប់តឹងពេក** — ឈ្មោះខ្លះខ្លី លេខខ្លះមានទម្រង់ផ្សេង។ កុំបដិសេធព័ត៌មានត្រឹមត្រូវ។
- **ទុកចិត្តតែ HTML** — server ត្រូវពិនិត្យជានិច្ច។
`,
  task: `
បន្ថែមច្បាប់ពិនិត្យលើទម្រង់ខាងក្រោម៖

1. ឈ្មោះត្រូវបំពេញ ហើយយ៉ាងតិច 2 តួ។
2. អាយុត្រូវបំពេញ ហើយពី 10 ដល់ 18។
3. អ៊ីមែលទុកទទេបាន តែបើវាយ ត្រូវជាអ៊ីមែល។
4. ត្រូវធីក «ខ្ញុំយល់ព្រម» មុនផ្ញើ។

សាកធ្វើឲ្យខុសម្ដងមួយចំណុច ដើម្បីពិនិត្យច្បាប់នីមួយៗ។

${play(`
<h1>ជំរុំវិទ្យាសាស្ត្រ</h1>
<form action="thanks.html">
  <p>
    <label for="fullname">ឈ្មោះ៖</label>
    <input type="text" id="fullname" name="fullname">
  </p>
  <p>
    <label for="age">អាយុ៖</label>
    <input type="text" id="age" name="age">
  </p>
  <p>
    <label for="email">អ៊ីមែល៖</label>
    <input type="text" id="email" name="email">
  </p>
  <p>
    <input type="checkbox" id="agree" name="agree" value="yes">
    <label for="agree">ខ្ញុំយល់ព្រមគោរពច្បាប់ជំរុំ</label>
  </p>
  <button>ចុះឈ្មោះ</button>
</form>
`)}
`,
  answer: `
កុំភ្លេចប្ដូរ \`type\` របស់អាយុ និងអ៊ីមែល។ \`required\` លើ checkbox មានន័យថាត្រូវធីក។

${play(`
<h1>ជំរុំវិទ្យាសាស្ត្រ</h1>
<form action="thanks.html">
  <p>
    <label for="fullname">ឈ្មោះ (ត្រូវបំពេញ)៖</label>
    <input type="text" id="fullname" name="fullname" minlength="2" required>
  </p>
  <p>
    <label for="age">អាយុ 10 ដល់ 18 (ត្រូវបំពេញ)៖</label>
    <input type="number" id="age" name="age" min="10" max="18" required>
  </p>
  <p>
    <label for="email">អ៊ីមែល (បើមាន)៖</label>
    <input type="email" id="email" name="email">
  </p>
  <p>
    <input type="checkbox" id="agree" name="agree" value="yes" required>
    <label for="agree">ខ្ញុំយល់ព្រមគោរពច្បាប់ជំរុំ</label>
  </p>
  <button>ចុះឈ្មោះ</button>
</form>
`)}
`,
  keyPoints: [
    '`required` មិនឲ្យទុកទទេ។',
    '`minlength` សម្រាប់អក្សរ ហើយ `min` និង `max` សម្រាប់ចំនួន និងថ្ងៃ។',
    'HTML មិនអាចរក្សាទុកព័ត៌មាន។ ត្រូវការកម្មវិធីលើ server។',
    'Server ត្រូវពិនិត្យម្ដងទៀតជានិច្ច។',
    'GET ដាក់ព័ត៌មានក្នុងអាសយដ្ឋាន។ ព័ត៌មានឯកជនប្រើ POST និង `https://`។',
    'សួរតែព័ត៌មានដែលត្រូវការ។',
  ],
  questions: [
    mc(
      'Attribute ណាមិនឲ្យផ្ញើទម្រង់ ពេលប្រអប់ទទេ?',
      [
        ['`required`', true],
        ['`placeholder`', false],
        ['`checked`', false],
        ['`value`', false],
      ],
      '`required` មានន័យថា ត្រូវបំពេញ។',
    ),
    mc(
      'ប្រអប់ថ្នាក់ត្រូវទទួលតែពី 7 ដល់ 12។ កូដណាត្រឹមត្រូវ?',
      [
        ['`<input type="number" min="7" max="12">`', true],
        ['`<input type="text" min="7" max="12">`', false],
        ['`<input type="number" minlength="7" maxlength="12">`', false],
        ['`<input type="number" rows="7" cols="12">`', false],
      ],
      '`min` និង `max` ដំណើរការជាមួយ `number` មិនមែន `text`។',
    ),
    mc(
      'តើ `<input required="false">` ធ្វើដូចម្ដេច?',
      [
        ['ប្រអប់នៅតែត្រូវបំពេញ', true],
        ['ប្រអប់អាចទុកទទេ', false],
        ['ប្រអប់ត្រូវបានលាក់', false],
        ['ទំព័របើកមិនបាន', false],
      ],
      'Boolean attribute គ្រាន់តែមាន គឺបើក។ ត្រូវលុបវាចេញទាំងស្រុង។',
    ),
    mc(
      'ហេតុអ្វី server ត្រូវពិនិត្យព័ត៌មានម្ដងទៀត?',
      [
        ['ព្រោះអ្នកណាក៏អាចលុបច្បាប់ HTML ក្នុង browser បាន', true],
        ['ព្រោះ `required` ដំណើរការតែលើទូរស័ព្ទ', false],
        ['ព្រោះ HTML ពិនិត្យតែអក្សរអង់គ្លេស', false],
        ['ព្រោះ browser លុបព័ត៌មានជានិច្ច', false],
      ],
      'ការពិនិត្យក្នុង browser ជួយអ្នកប្រើ តែមិនមែនជាសន្តិសុខទេ។',
    ),
    mc(
      'ទម្រង់ចូលគណនីដែលមានពាក្យសម្ងាត់ គួរប្រើអ្វី?',
      [
        ['`method="post"` និង `https://`', true],
        ['`method="get"` និង `https://`', false],
        ['`method="get"` និង `http://`', false],
        ['`method="post"` និង `http://`', false],
      ],
      'GET បង្ហាញពាក្យសម្ងាត់ក្នុងអាសយដ្ឋាន ហើយ `http://` មិនការពារព័ត៌មានពេលធ្វើដំណើរ។',
    ),
    mc(
      'ទម្រង់ណាសមសម្រាប់ GET?',
      [
        ['ស្វែងរកសៀវភៅ', true],
        ['ចូលគណនី', false],
        ['ប្ដូរពាក្យសម្ងាត់', false],
        ['ផ្ញើសារឯកជន', false],
      ],
      'លទ្ធផលស្វែងរកអាចចែករំលែកជាតំណ ហើយមិនមែនជាព័ត៌មានឯកជន។',
    ),
    trueFalse(
      'HTML តែឯងអាចរក្សាទុកព័ត៌មានពីទម្រង់ចូលក្នុងបញ្ជីសិស្ស។',
      false,
      'ត្រូវមានកម្មវិធីលើ server ដើម្បីទទួល និងរក្សាទុក។',
    ),
    trueFalse(
      'បើមិនសរសេរ `method` ទម្រង់ប្រើ GET។',
      true,
      'GET ជាតម្លៃដើមរបស់ `method`។',
    ),
    trueFalse(
      'ទម្រង់ចុះឈ្មោះក្លឹបអាន គួរសួរលេខអត្តសញ្ញាណប័ណ្ណ ទោះមិនត្រូវការក៏ដោយ។',
      false,
      'សួរតែព័ត៌មានដែលត្រូវការ ដើម្បីការពារអ្នកប្រើ។',
    ),
    fillBlank(
      'បំពេញ attribute ឲ្យអត្ថបទមានយ៉ាងតិច 5 តួ៖ `<input type="text" ______="5">`',
      ['minlength', 'minLength', 'MINLENGTH', 'Minlength'],
      '`minlength` រាប់ចំនួនតួអក្សរ។',
    ),
  ],
});
