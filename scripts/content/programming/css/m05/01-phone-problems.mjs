import {
  code,
  fillBlank,
  lesson,
  mc,
  playCss,
  table,
  trueFalse,
} from '../helpers.mjs';

export const CSS_PHONE_PROBLEMS = lesson({
  title: 'ហេតុអ្វីទំព័រខូចលើទូរស័ព្ទ?',
  slug: 'css-phone-problems',
  minutes: 40,
  objectives: [
    'ស្គាល់មូលហេតុទូទៅដែលធ្វើឲ្យទំព័រហៀរចេញ។',
    'រកធាតុដែលធំពេកដោយ `outline`។',
    'ជួសជុលទទឹងថេរ តារាង និងពាក្យវែង។',
  ],
  body: `
## អ្នកអានភាគច្រើនកាន់ទូរស័ព្ទ

អ្នកសរសេរកូដលើកុំព្យូទ័រ តែមិត្តភក្តិរបស់អ្នកនឹងបើកវាលើទូរស័ព្ទ។ អេក្រង់កុំព្យូទ័រទទឹងលើស 1000px តែទូរស័ព្ទប្រហែល 360 ដល់ 430px ប៉ុណ្ណោះ។

សញ្ញាថាទំព័រខូច៖

- ត្រូវអូសទៅ **ចំហៀង** ដើម្បីអាន។
- អក្សរតូចពេក ត្រូវពង្រីកដោយម្រាមដៃ។
- តំណនៅជិតគ្នា ចុចខុសញឹកញាប់។

## ពិនិត្យ viewport មុនគេ

ក្នុងវគ្គ HTML អ្នកបានដាក់បន្ទាត់នេះក្នុង \`<head>\`៖

${code('<meta name="viewport" content="width=device-width, initial-scale=1">', 'html')}

បើគ្មានវា ទូរស័ព្ទធ្វើពុតជាអេក្រង់ធំ ហើយបង្រួមទំព័រ។ អ្វីៗដែលអ្នករៀនក្នុងជំពូកនេះត្រូវការបន្ទាត់នេះ **លើគ្រប់ទំព័រ**។

## មូលហេតុទី 1៖ ទទឹងថេរ

### ឧទាហរណ៍៖ ធំជាងអេក្រង់

${playCss(
  `
<div class="notice">
  <h2>បើកវគ្គហែលទឹក</h2>
  <p>ចុះឈ្មោះមុនថ្ងៃទី 20។ រៀនរាល់ល្ងាចថ្ងៃពុធ និងថ្ងៃសុក្រ។</p>
</div>
`,
  `
* {
  box-sizing: border-box;
}

.notice {
  color: white;
  background-color: #1e3a5f;
  width: 560px;
  padding: 1rem;
}
`,
)}

ចុច **ទូរស័ព្ទ** រួចអូសលទ្ធផលទៅចំហៀង។ ប្ដូរ \`width\` ទៅ \`max-width\` រួចចុចដំណើរការ។ បញ្ហាបាត់!

## មូលហេតុទី 2៖ តារាងធំ

តារាងមានជួរឈរច្រើន មិនអាចរួមតូចជាងពាក្យរបស់វាទេ។ ដាក់វាក្នុងប្រអប់ដែលអូសបាន៖

### ឧទាហរណ៍៖ តារាងដែលអូសបាន

${playCss(
  `
<div class="table-box">
  <table>
    <tr><th>ម៉ោង</th><th>ច័ន្ទ</th><th>អង្គារ</th><th>ពុធ</th><th>ព្រហស្បតិ៍</th><th>សុក្រ</th></tr>
    <tr><td>7:00</td><td>គណិតវិទ្យា</td><td>ភាសាខ្មែរ</td><td>រូបវិទ្យា</td><td>គីមីវិទ្យា</td><td>ប្រវត្តិវិទ្យា</td></tr>
    <tr><td>8:00</td><td>ជីវវិទ្យា</td><td>គណិតវិទ្យា</td><td>ភូមិវិទ្យា</td><td>ភាសាខ្មែរ</td><td>កីឡា</td></tr>
  </table>
</div>
<p>អត្ថបទនេះនៅកន្លែងដដែល ពេលអ្នកអូសតារាង។</p>
`,
  `
.table-box {
  overflow-x: auto;
}

table {
  border-collapse: collapse;
}

th,
td {
  border: 1px solid #0f766e;
  padding: 0.75rem;
  white-space: nowrap;
}
`,
)}

- \`overflow-x: auto\`៖ បង្ហាញរបារអូស តែពេលត្រូវការ។
- \`white-space: nowrap\`៖ ហាមពាក្យក្នុងក្រឡាចុះបន្ទាត់។

ឥឡូវមានតែ **តារាង** ដែលអូស មិនមែនទំព័រទាំងមូលទេ។

## មូលហេតុទី 3៖ ពាក្យវែងគ្មានដកឃ្លា

អាសយដ្ឋានគេហទំព័រ ឬអ៊ីមែលវែង មិនដាច់បន្ទាត់ទេ។ \`overflow-wrap: break-word\` អនុញ្ញាតឲ្យកាត់វា៖

${playCss(
  `
<p class="link-text">https://example.com/school/documents/2026/december/holiday-timetable</p>
`,
  `
.link-text {
  color: #222222;
  background-color: #fde68a;
  padding: 1rem;
  overflow-wrap: break-word;
}
`,
)}

លុប \`overflow-wrap\` រួចមើលក្នុងទំហំ **ទូរស័ព្ទ**។

## មូលហេតុទី 4៖ រូបធំ

អ្នកចេះរួចហើយ៖ \`img { max-width: 100%; height: auto; }\`។

## រកធាតុដែលខូច

ពេលទំព័រវែង ពិបាកដឹងថាអ្វីធំពេក។ ដាក់ខ្សែជុំវិញធាតុ **ទាំងអស់** បណ្ដោះអាសន្ន៖

${playCss(
  `
<h1>ក្លឹបអានសៀវភៅ</h1>
<p>យើងជួបគ្នារៀងរាល់ថ្ងៃអាទិត្យ។</p>
<div class="hidden-problem">
  <p>សូមយកសៀវភៅមួយក្បាលមកចែករំលែក។</p>
</div>
`,
  `
* {
  outline: 2px solid crimson;
}

.hidden-problem {
  width: 500px;
}
`,
)}

ក្នុងទំហំ **ទូរស័ព្ទ** ខ្សែក្រហមមួយលាតហួសអេក្រង់។ នោះជាអ្នកខុស! \`outline\` ដូច \`border\` តែមិនយកកន្លែង ដូច្នេះវាមិនធ្វើឲ្យទំព័រប្ដូរ។ លុបវាចោលពេលរួច។

លើកុំព្យូទ័រ អ្នកក៏អាចបើក Developer Tools (\`F12\`) រួចជ្រើសរូបទូរស័ព្ទ ដើម្បីមើលទំព័រក្នុងទំហំតូច។ ប៉ុន្តែសាកលើទូរស័ព្ទពិតម្ដង គឺល្អបំផុត។

## កំហុសដែលជួបញឹកញាប់

- **\`body { overflow-x: hidden; }\`** — វាលាក់បញ្ហា មិនមែនជួសជុលទេ។ ខ្លឹមសារខាងស្ដាំត្រូវកាត់ចោល។
- **ភ្លេច viewport លើទំព័រមួយ** — ទំព័រនោះតូចល្អិតលើទូរស័ព្ទ។
- **ពិនិត្យតែនៅចុងបញ្ចប់** — ពិនិត្យរាល់ពេលបន្ថែមផ្នែកថ្មី។
- **ធ្វើឲ្យអក្សរតូច ដើម្បីឲ្យសម** — ប្ដូរការរៀបចំ កុំបង្រួមអក្សរ។
`,
  task: `
ទំព័រនេះមាន **បី** បញ្ហាលើទូរស័ព្ទ។ រកវា ហើយកែតែ CSS៖

1. ប្រអប់ដែលមានទទឹងថេរ។
2. តារាងដែលធំជាងអេក្រង់។
3. តំណវែងដែលមិនដាច់បន្ទាត់។

${playCss(
  `
<h1>ទស្សនកិច្ចសាលា</h1>
<div class="info">សូមនាំមួក ទឹក និងថ្នាំការពារកម្ដៅថ្ងៃ។</div>
<div class="prices">
  <table>
    <tr><th>កន្លែង</th><th>សិស្ស</th><th>គ្រូ</th><th>ម៉ោងបើក</th><th>ម៉ោងបិទ</th></tr>
    <tr><td>សារមន្ទីរជាតិ</td><td>2000 រៀល</td><td>4000 រៀល</td><td>8:00 ព្រឹក</td><td>5:00 ល្ងាច</td></tr>
  </table>
</div>
<p class="address">https://example.com/school-trips/national-museum/registration-form</p>
`,
  `
* {
  box-sizing: border-box;
}

.info {
  color: #222222;
  background-color: #fde68a;
  width: 550px;
  padding: 1rem;
}

td,
th {
  padding: 0.75rem;
  white-space: nowrap;
}
`,
)}
`,
  answer: `
${playCss(
  `
<h1>ទស្សនកិច្ចសាលា</h1>
<div class="info">សូមនាំមួក ទឹក និងថ្នាំការពារកម្ដៅថ្ងៃ។</div>
<div class="prices">
  <table>
    <tr><th>កន្លែង</th><th>សិស្ស</th><th>គ្រូ</th><th>ម៉ោងបើក</th><th>ម៉ោងបិទ</th></tr>
    <tr><td>សារមន្ទីរជាតិ</td><td>2000 រៀល</td><td>4000 រៀល</td><td>8:00 ព្រឹក</td><td>5:00 ល្ងាច</td></tr>
  </table>
</div>
<p class="address">https://example.com/school-trips/national-museum/registration-form</p>
`,
  `
* {
  box-sizing: border-box;
}

.info {
  color: #222222;
  background-color: #fde68a;
  max-width: 550px;
  padding: 1rem;
}

.prices {
  overflow-x: auto;
}

td,
th {
  padding: 0.75rem;
  white-space: nowrap;
}

.address {
  overflow-wrap: break-word;
}
`,
)}

ក្នុងទំហំទូរស័ព្ទ ទំព័រលែងអូសទៅចំហៀង។ មានតែតារាងទេដែលអូសបាន។
`,
  keyPoints: [
    'គ្រប់ទំព័រត្រូវមាន viewport ក្នុង `<head>`។',
    'ទទឹងថេរធំៗជាមូលហេតុទូទៅបំផុត។ ប្រើ `max-width`។',
    'ដាក់តារាងធំក្នុងប្រអប់ដែលមាន `overflow-x: auto`។',
    '`overflow-wrap: break-word` កាត់ពាក្យវែងដែលគ្មានដកឃ្លា។',
    '`* { outline: … }` ជួយរកធាតុដែលធំពេក។',
  ],
  questions: [
    mc(
      'អ្វីកើតឡើងលើទូរស័ព្ទ បើភ្លេច viewport?',
      [
        ['ទំព័រត្រូវបង្រួមឲ្យតូចល្អិត', true],
        ['ទំព័របាត់រូបទាំងអស់', false],
        ['CSS ឈប់ដំណើរការទាំងស្រុង', false],
        ['ទំព័រប្ដូរទៅភាសាអង់គ្លេស', false],
      ],
      'ទូរស័ព្ទសន្មតថាទំព័រត្រូវការអេក្រង់ធំ រួចបង្រួមវា។',
    ),
    mc(
      'កូដណាទំនងធ្វើឲ្យទំព័រហៀរចេញលើទូរស័ព្ទ?',
      [
        ['`width: 700px;`', true],
        ['`max-width: 700px;`', false],
        ['`width: 100%;` លើ `border-box`', false],
        ['`padding: 1rem;` លើ `p`', false],
      ],
      'ទទឹងថេរ 700 ធំជាងអេក្រង់ទូរស័ព្ទ។',
    ),
    mc(
      'វិធីណាល្អបំផុតសម្រាប់តារាងមានជួរឈរច្រើន?',
      [
        ['ដាក់ក្នុងប្រអប់មាន `overflow-x: auto`', true],
        ['បង្រួមអក្សរមក `6px`', false],
        ['ដាក់ `display: none` លើតារាង', false],
        ['ប្រើ `width: 2000px`', false],
      ],
      'មានតែតារាងដែលអូស ហើយអក្សរនៅតែអានបាន។',
    ),
    mc(
      'តំណវែងមួយហៀរចេញពីប្រអប់។ ត្រូវបន្ថែមអ្វី?',
      [
        ['`overflow-wrap: break-word;`', true],
        ['`white-space: nowrap;`', false],
        ['`text-align: right;`', false],
        ['`font-weight: 700;`', false],
      ],
      'វាអនុញ្ញាតឲ្យ browser កាត់ពាក្យវែង។ `nowrap` ធ្វើផ្ទុយ។',
    ),
    mc(
      'ហេតុអ្វីប្រើ `outline` ជំនួស `border` ពេលរកកំហុស?',
      [
        ['`outline` មិនយកកន្លែង ដូច្នេះទំព័រមិនប្ដូរ', true],
        ['`outline` លឿនជាងអ៊ីនធឺណិត', false],
        ['`border` មិនអាចមានពណ៌', false],
        ['`outline` ជួសជុលកំហុសដោយខ្លួនឯង', false],
      ],
      '`border` បន្ថែមទំហំ ហើយអាចបង្កើតបញ្ហាថ្មី។',
    ),
    mc(
      '`body { overflow-x: hidden; }` មានបញ្ហាអ្វី?',
      [
        ['វាលាក់បញ្ហា ហើយកាត់ខ្លឹមសារខាងស្ដាំចោល', true],
        ['វាធ្វើឲ្យអក្សរធំពេក', false],
        ['វាលុប viewport', false],
        ['វាបន្ថែមរបារអូស', false],
      ],
      'រកធាតុដែលធំពេក ហើយកែវាជំនួសវិញ។',
    ),
    trueFalse(
      'អេក្រង់ទូរស័ព្ទភាគច្រើនទទឹងប្រហែល 360 ដល់ 430px។',
      true,
      'ដូច្នេះប្រអប់ `500px` ធំពេកសម្រាប់វា។',
    ),
    trueFalse(
      'បើទំព័រមិនសមនឹងទូរស័ព្ទ គួរធ្វើឲ្យអក្សរតូចជាងមុន។',
      false,
      'ប្ដូរការរៀបចំវិញ។ អក្សរតូចពិបាកអាន។',
    ),
    trueFalse(
      '`overflow-x: auto` បង្ហាញរបារអូសតែពេលខ្លឹមសារធំជាងប្រអប់។',
      true,
      'បើសមល្មម គ្មានអ្វីត្រូវអូសទេ។',
    ),
    fillBlank(
      'បំពេញពាក្យ៖ `overflow-x: ____;` ដើម្បីឲ្យប្រអប់អូសបានពេលត្រូវការ។',
      ['auto', 'Auto', 'AUTO'],
      '`auto` សម្រេចដោយខ្លួនឯងថាត្រូវការអូសឬទេ។',
    ),
  ],
});
