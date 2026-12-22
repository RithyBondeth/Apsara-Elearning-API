import {
  code,
  fillBlank,
  lesson,
  mc,
  play,
  table,
  trueFalse,
} from '../helpers.mjs';

export const INPUT_TYPES = lesson({
  title: 'ប្រភេទប្រអប់បំពេញ',
  slug: 'html-input-types',
  minutes: 50,
  objectives: [
    'ជ្រើស `type` ឲ្យត្រូវនឹងព័ត៌មាន។',
    'បង្កើតជម្រើសដោយ radio, checkbox និង `<select>`។',
    'រៀបសំណួរដែលទាក់ទងគ្នាដោយ `<fieldset>`។',
  ],
  body: `
## \`type\` ប្តូរប្រអប់

\`<input>\` មួយអាចក្លាយជាប្រអប់អក្សរ ប្រតិទិន ឬប៊ូតុងជ្រើស។ វាអាស្រ័យលើ attribute \`type\`។

${table(
  ['`type`', 'សម្រាប់', 'អ្វីពិសេស'],
  [
    ['`text`', 'អក្សរខ្លី', 'ប្រភេទធម្មតា'],
    ['`email`', 'អ៊ីមែល', 'ទូរស័ព្ទបង្ហាញសញ្ញា `@`'],
    ['`tel`', 'លេខទូរស័ព្ទ', 'ទូរស័ព្ទបង្ហាញក្ដារលេខ'],
    ['`number`', 'ចំនួន', 'ទទួលតែលេខ'],
    ['`date`', 'កាលបរិច្ឆេទ', 'បង្ហាញប្រតិទិន'],
    ['`password`', 'ពាក្យសម្ងាត់', 'លាក់អក្សរ'],
  ],
)}

${play(`
<form action="thanks.html">
  <p>
    <label for="email">អ៊ីមែល៖</label>
    <input type="email" id="email" name="email">
  </p>
  <p>
    <label for="people">ចំនួនមនុស្ស៖</label>
    <input type="number" id="people" name="people" min="1" max="10">
  </p>
  <p>
    <label for="day">ថ្ងៃមកដល់៖</label>
    <input type="date" id="day" name="day">
  </p>
  <button>កក់ទុក</button>
</form>
`)}

សាកវាយអក្សរក្នុងប្រអប់ចំនួន។ ប្រើលេខ \`0–9\` ព្រោះ \`number\` មិនស្គាល់លេខខ្មែរ \`០–៩\` ទេ។

លេខទូរស័ព្ទប្រើ \`tel\` មិនមែន \`number\` ទេ។ យើងមិនបូកដកលេខទូរស័ព្ទ ហើយលេខ 0 ខាងមុខសំខាន់។

## ជ្រើសតែមួយ៖ radio

\`type="radio"\` សម្រាប់ជម្រើសដែលយក **តែមួយ**៖

${play(`
<form action="thanks.html">
  <p>អ្នកមកសាលាដោយអ្វី?</p>
  <p>
    <input type="radio" id="bike" name="travel" value="bike">
    <label for="bike">កង់</label>
  </p>
  <p>
    <input type="radio" id="moto" name="travel" value="moto">
    <label for="moto">ម៉ូតូ</label>
  </p>
  <p>
    <input type="radio" id="walk" name="travel" value="walk">
    <label for="walk">ដើរ</label>
  </p>
  <button>ផ្ញើ</button>
</form>
`)}

ច្បាប់បីរបស់ radio៖

1. ជម្រើសក្នុងក្រុមតែមួយមាន \`name\` **ដូចគ្នា**។
2. \`id\` **ខុសគ្នា** ដើម្បីភ្ជាប់ \`<label>\`។
3. \`value\` ខុសគ្នា ព្រោះវាជាអ្វីដែលត្រូវផ្ញើ។

សាកប្ដូរ \`name\` មួយឲ្យខុស។ ឥឡូវអ្នកអាចជ្រើសពីរបាន ដែលមិនត្រឹមត្រូវ។

## ជ្រើសបានច្រើន៖ checkbox

\`type="checkbox"\` សម្រាប់ជម្រើសដែលយក **សូន្យ មួយ ឬច្រើន**៖

${play(`
<form action="thanks.html">
  <p>អ្នកចូលចិត្តអ្វី?</p>
  <p>
    <input type="checkbox" id="music" name="hobby" value="music" checked>
    <label for="music">តន្ត្រី</label>
  </p>
  <p>
    <input type="checkbox" id="sport" name="hobby" value="sport">
    <label for="sport">កីឡា</label>
  </p>
  <button>ផ្ញើ</button>
</form>
`)}

\`checked\` ធ្វើឲ្យជម្រើសត្រូវបានធីករួចជាស្រេច។ វាជា boolean attribute ដូច \`controls\`។

## បញ្ជីទម្លាក់៖ \`<select>\`

បើមានជម្រើសច្រើន ដូចជាខេត្ត ប្រើ \`<select>\` ដើម្បីសន្សំកន្លែង៖

${play(`
<form action="thanks.html">
  <label for="province">ខេត្ត៖</label>
  <select id="province" name="province">
    <option value="">— សូមជ្រើស —</option>
    <option value="battambang">បាត់ដំបង</option>
    <option value="kampot">កំពត</option>
    <option value="siem-reap">សៀមរាប</option>
  </select>
  <button>ផ្ញើ</button>
</form>
`)}

\`name\` ដាក់លើ \`<select>\` ហើយ \`value\` ដាក់លើ \`<option>\`។ អ្នកប្រើឃើញ «កំពត» តែទម្រង់ផ្ញើ \`kampot\`។

## ជ្រើសប្រភេទណា?

${table(
  ['ស្ថានភាព', 'ប្រើ'],
  [
    ['យកតែមួយ ក្នុង ២ ទៅ ៥ ជម្រើស', 'radio'],
    ['យកតែមួយ ក្នុងជម្រើសច្រើន', '`<select>`'],
    ['យកបានច្រើន', 'checkbox'],
    ['យល់ព្រម ឬមិនយល់ព្រម', 'checkbox មួយ'],
    ['ចម្លើយសេរី', '`text` ឬ `<textarea>`'],
  ],
)}

## ដាក់សំណួរជាក្រុម៖ \`<fieldset>\`

\`<fieldset>\` គូសប្រអប់ជុំវិញជម្រើស ហើយ \`<legend>\` ជាសំណួររបស់ក្រុម៖

### ឧទាហរណ៍៖ សំណួរ radio ពេញលេញ

${play(`
<form action="thanks.html">
  <fieldset>
    <legend>ទំហំអាវ</legend>
    <input type="radio" id="s" name="size" value="s">
    <label for="s">តូច</label>
    <input type="radio" id="m" name="size" value="m" checked>
    <label for="m">មធ្យម</label>
    <input type="radio" id="l" name="size" value="l">
    <label for="l">ធំ</label>
  </fieldset>
  <button>ផ្ញើ</button>
</form>
`)}

កម្មវិធីអានអេក្រង់អានសំណួរ និងជម្រើសជាមួយគ្នា៖ «ទំហំអាវ មធ្យម»។ ប្រើវារាល់ពេលមានក្រុម radio ឬ checkbox។

## កំហុសដែលជួបញឹកញាប់

**ភ្លេច \`value\` លើ radio**

${code(`
<input type="radio" name="travel">
`)}

ទម្រង់នឹងផ្ញើ \`travel=on\`។ អ្នកមិនដឹងថាគេជ្រើសអ្វីទេ។

**Radio មាន \`name\` ខុសគ្នា** — អ្នកប្រើអាចជ្រើសទាំងអស់។

**ប្រើ radio តែមួយ** — ជ្រើសហើយដកវិញមិនបាន។ ប្រើ checkbox។

**ជឿថា \`password\` ការពារព័ត៌មាន** — វាលាក់តែអក្សរលើអេក្រង់។ មេរៀនបន្ទាប់ពន្យល់បន្ថែម។
`,
  task: `
បង្កើតទម្រង់កុម្ម៉ង់អាហារថ្ងៃត្រង់៖

1. ក្រុម radio «ម្ហូប»៖ បាយសាច់ជ្រូក ឬគុយទាវ។
2. ក្រុម checkbox «បន្ថែម»៖ ពងទា និងទឹកកក។
3. \`<select>\` «ម៉ោងយក»៖ 11:00 ឬ 12:00។
4. ប្រអប់ចំនួន ពី 1 ដល់ 5។

ផ្ញើ រួចពិនិត្យព័ត៌មានក្នុងអាសយដ្ឋាន។

${play(`
<h1>កុម្ម៉ង់អាហារ</h1>
<form action="thanks.html">

  <button>កុម្ម៉ង់</button>
</form>
`)}
`,
  answer: `
Radio ទាំងពីរមាន \`name="food"\` ដូចគ្នា។

${play(`
<h1>កុម្ម៉ង់អាហារ</h1>
<form action="thanks.html">
  <fieldset>
    <legend>ម្ហូប</legend>
    <input type="radio" id="pork" name="food" value="pork-rice" checked>
    <label for="pork">បាយសាច់ជ្រូក</label>
    <input type="radio" id="noodle" name="food" value="noodle">
    <label for="noodle">គុយទាវ</label>
  </fieldset>
  <fieldset>
    <legend>បន្ថែម</legend>
    <input type="checkbox" id="egg" name="extra" value="egg">
    <label for="egg">ពងទា</label>
    <input type="checkbox" id="ice" name="extra" value="ice">
    <label for="ice">ទឹកកក</label>
  </fieldset>
  <p>
    <label for="time">ម៉ោងយក៖</label>
    <select id="time" name="time">
      <option value="11:00">11:00</option>
      <option value="12:00">12:00</option>
    </select>
  </p>
  <p>
    <label for="amount">ចំនួន៖</label>
    <input type="number" id="amount" name="amount" min="1" max="5" value="1">
  </p>
  <button>កុម្ម៉ង់</button>
</form>
`)}
`,
  keyPoints: [
    '`type` ត្រឹមត្រូវជួយអ្នកប្រើវាយលឿន ជាពិសេសលើទូរស័ព្ទ។',
    'Radio យកតែមួយ ហើយត្រូវមាន `name` ដូចគ្នា។',
    'Checkbox យកបានច្រើន។',
    '`<select>` និង `<option>` សម្រាប់ជម្រើសច្រើន។',
    '`<fieldset>` និង `<legend>` ដាក់ជម្រើសជាក្រុម។',
  ],
  questions: [
    mc(
      'សំណួរដែលយកចម្លើយតែមួយ ក្នុងបីជម្រើស គួរប្រើ `type` ណា?',
      [
        ['`radio`', true],
        ['`checkbox`', false],
        ['`text`', false],
        ['`password`', false],
      ],
      'Radio អនុញ្ញាតឲ្យជ្រើសតែមួយក្នុងក្រុម។',
    ),
    mc(
      'តើធ្វើដូចម្ដេចឲ្យ radio បីជាក្រុមតែមួយ?',
      [
        ['ឲ្យវាមាន `name` ដូចគ្នា', true],
        ['ឲ្យវាមាន `id` ដូចគ្នា', false],
        ['ឲ្យវាមាន `value` ដូចគ្នា', false],
        ['ដាក់វាក្នុង `<p>` តែមួយ', false],
      ],
      '`name` ដូចគ្នាបង្កើតក្រុម ហើយ `id` ត្រូវខុសគ្នាជានិច្ច។',
    ),
    mc(
      '`type` ណាសមបំផុតសម្រាប់លេខទូរស័ព្ទ?',
      [
        ['`tel`', true],
        ['`number`', false],
        ['`date`', false],
        ['`email`', false],
      ],
      '`tel` បង្ហាញក្ដារលេខ ហើយរក្សាលេខ 0 ខាងមុខ។',
    ),
    mc(
      'អ្នកប្រើត្រូវជ្រើសខេត្តមួយក្នុងចំណោម ២៥ រាជធានីខេត្ត។ អ្វីសមបំផុត?',
      [
        ['`<select>`', true],
        ['radio ២៥', false],
        ['checkbox ២៥', false],
        ['`<textarea>`', false],
      ],
      '`<select>` សន្សំកន្លែង ហើយអនុញ្ញាតតែមួយជម្រើស។',
    ),
    mc(
      'ក្នុង `<option value="kampot">កំពត</option>` តើទម្រង់ផ្ញើអ្វី?',
      [
        ['`kampot`', true],
        ['`កំពត`', false],
        ['`option`', false],
        ['`value`', false],
      ],
      'អ្នកប្រើឃើញអត្ថបទ តែទម្រង់ផ្ញើ `value`។',
    ),
    mc(
      'តើ `<legend>` ធ្វើអ្វី?',
      [
        ['ដាក់ចំណងជើងឲ្យក្រុមក្នុង `<fieldset>`', true],
        ['ដាក់ចំណងជើងឲ្យតារាង', false],
        ['បង្កើតជម្រើសថ្មី', false],
        ['ផ្ញើទម្រង់', false],
      ],
      '`<legend>` ជាសំណួរ ឬចំណងជើងរបស់ក្រុម។',
    ),
    trueFalse(
      'Checkbox អនុញ្ញាតឲ្យជ្រើសលើសពីមួយ។',
      true,
      'អ្នកប្រើអាចធីកសូន្យ មួយ ឬច្រើន។',
    ),
    trueFalse(
      '`type="number"` ទទួលលេខខ្មែរ ដូចជា ៥។',
      false,
      'វាទទួលតែលេខ `0–9`។ បើត្រូវការលេខខ្មែរ ប្រើ `text`។',
    ),
    trueFalse(
      '`checked` ធ្វើឲ្យជម្រើសត្រូវបានជ្រើសរួចជាស្រេច។',
      true,
      'វាជា boolean attribute ប្រើបានលើ radio និង checkbox។',
    ),
    fillBlank(
      'បំពេញ `type` ដែលបង្ហាញប្រតិទិន៖ `<input type="______">`',
      ['date', 'DATE', 'Date'],
      '`date` ឲ្យអ្នកប្រើជ្រើសថ្ងៃពីប្រតិទិន។',
    ),
  ],
});
