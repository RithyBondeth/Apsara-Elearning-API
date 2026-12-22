import {
  code,
  fillBlank,
  lesson,
  mc,
  playCss,
  table,
  trueFalse,
} from '../helpers.mjs';

export const CSS_TRANSITIONS = lesson({
  title: 'ចលនាស្រាលៗ៖ transition',
  slug: 'css-transitions',
  minutes: 40,
  objectives: [
    'ធ្វើឲ្យការប្ដូរពណ៌ និងទីតាំងរលូនដោយ `transition`។',
    'ផ្លាស់ទី ពង្រីក និងបង្វិលដោយ `transform`។',
    'គោរពអ្នកដែលមិនចង់បានចលនា។',
  ],
  body: `
## ពីលោត ទៅរលូន

ពេល hover ពណ៌ប្ដូរភ្លាមៗ ដូចបើកភ្លើង។ \`transition\` ធ្វើឲ្យវាប្ដូរបន្តិចម្ដងៗ ដូចថ្ងៃរះ៖

${code('transition: background-color 200ms;', 'css')}

${table(
  ['ផ្នែក', 'ន័យ'],
  [
    ['`background-color`', 'អ្វីដែលត្រូវប្ដូររលូន'],
    ['`200ms`', 'រយៈពេល (1000ms = 1 វិនាទី)'],
  ],
)}

### ឧទាហរណ៍៖ គ្មាន និងមាន transition

${playCss(
  `
<button class="sudden">លោត</button>
<button class="smooth">រលូន</button>
`,
  `
button {
  color: white;
  background-color: #1e3a5f;
  padding: 1rem 2rem;
  border: none;
  border-radius: 8px;
  font: inherit;
}

button:hover {
  background-color: #0f766e;
}

.smooth {
  transition: background-color 400ms;
}
`,
)}

ដាក់ mouse លើប៊ូតុងនីមួយៗ (លើទូរស័ព្ទ ប៉ះវា)។ សាកប្ដូរ \`400ms\` ទៅ \`3s\`៖ យឺតពេក គួរឲ្យធុញ!

**ច្បាប់សំខាន់៖** ដាក់ \`transition\` លើច្បាប់ធម្មតា **មិនមែន** ក្នុង \`:hover\` ទេ។ បើដាក់ក្នុង \`:hover\` វារលូនពេលចូល តែលោតពេលចេញ។

## transform៖ ផ្លាស់ទីដោយមិនរុញអ្នកដទៃ

${table(
  ['កូដ', 'លទ្ធផល'],
  [
    ['`transform: translateY(-4px)`', 'ឡើងលើ 4px'],
    ['`transform: scale(1.05)`', 'ធំជាងមុន 5%'],
    ['`transform: rotate(5deg)`', 'បង្វិល 5 ដឺក្រេ'],
  ],
)}

ធាតុផ្សេងមិនរើទេ។ ដូច្នេះវាល្អជាងការប្ដូរ \`margin\` ឬ \`width\` ដែលធ្វើឲ្យទំព័រលោត។

### ឧទាហរណ៍៖ កាតអណ្ដែត

${playCss(
  `
<div class="cards">
  <a class="card" href="about.html">
    <img src="images/angkor-wat.jpg" alt="ប្រាសាទអង្គរវត្ត">
    <strong>ដំណើរទៅសៀមរាប</strong>
  </a>
  <a class="card" href="about.html">
    <img src="images/num-banh-chok.jpg" alt="នំបញ្ចុក">
    <strong>រៀនធ្វើនំបញ្ចុក</strong>
  </a>
</div>
`,
  `
body {
  background-color: #f1f5f9;
}

.cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 1rem;
  padding: 0.5rem;
}

.card {
  color: #222222;
  background-color: white;
  display: block;
  padding: 0.75rem;
  border-radius: 12px;
  box-shadow: 0 2px 6px rgb(0 0 0 / 20%);
  text-decoration: none;
  transition:
    transform 200ms,
    box-shadow 200ms;
}

.card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 20px rgb(0 0 0 / 25%);
}

.card img {
  display: block;
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
  border-radius: 8px;
  margin-bottom: 0.5rem;
}
`,
)}

ចង់ប្ដូរពីរយ៉ាង? ញែកដោយ \`,\`។

## អ្វីដែលប្ដូររលូនបាន?

- **បាន**៖ ពណ៌, \`transform\`, \`opacity\` (ភាពថ្លា), \`box-shadow\`។
- **ធម្មតាមិនបាន**៖ \`display\`, \`font-family\`, \`background-image\`។ វាលោតភ្លាម។

\`opacity: 0\` ថ្លាទាំងស្រុង \`opacity: 1\` ឃើញធម្មតា។

## ប៉ុន្មានល្មម?

- \`150ms\` ដល់ \`300ms\`៖ ល្អសម្រាប់ប៊ូតុង និងកាត។
- លើស \`500ms\`៖ មានអារម្មណ៍ថាទំព័រយឺត។

ចលនាល្អគឺជួយអ្នកអានយល់ មិនមែនបង្អួតទេ។ បើអ្វីៗរើទាំងអស់ គ្មានអ្វីសំខាន់ទេ។

## អ្នកខ្លះវិលមុខ

ចលនាអាចធ្វើឲ្យមនុស្សខ្លះវិលមុខ ឬចង់ក្អួត។ ពួកគេអាចបិទចលនាក្នុងការកំណត់ទូរស័ព្ទ ឬកុំព្យូទ័រ។ គោរពវា៖

${code(
  `
@media (prefers-reduced-motion: reduce) {
  * {
    transition: none !important;
  }
}
`,
  'css',
)}

ដាក់កូដនេះនៅ **ចុង** \`style.css\`។ អ្នកធ្លាប់រៀនជៀសវាង \`!important\` តែនេះជាករណីដែលវាសម៖ យើងចង់ឲ្យវាឈ្នះគ្រប់ច្បាប់ពិតប្រាកដ។

## កំហុសដែលជួបញឹកញាប់

- **\`transition: 200\`** — ខ្វះឯកតា \`ms\` ឬ \`s\`។
- **ដាក់ក្នុង \`:hover\`** — លោតពេល mouse ចេញ។
- **Hover ប្ដូរ \`width\` ឬ \`margin\`** — ធាតុជុំវិញរើតាម។ ប្រើ \`transform\`។
- **\`transform\` លើ \`span\` ឬ \`a\` ធម្មតា** — មិនដំណើរការលើ inline ទេ។ ប្រើ \`inline-block\`។
- **ពីរច្បាប់ \`transform\`** — ច្បាប់ក្រោយជាន់ពីលើ។ សរសេររួម៖ \`translateY(-4px) scale(1.02)\`។
`,
  task: `
ធ្វើឲ្យកាត និងប៊ូតុងមានចលនា ដោយកែតែ CSS៖

1. \`.lesson\`៖ ពេល hover ឡើងលើ \`4px\` ក្នុង \`200ms\`។
2. \`.start\`៖ ពេល hover ផ្ទៃប្ដូរទៅ \`#115e59\` រលូនក្នុង \`200ms\`។
3. បិទចលនាសម្រាប់អ្នកដែលមិនចង់បាន។

${playCss(
  `
<div class="lesson">
  <h2>មេរៀនទី 1៖ ស្គាល់ភ្លេង</h2>
  <p>ស្ដាប់សំឡេងស្គរ និងទ្រ។</p>
  <button class="start">ចាប់ផ្ដើម</button>
</div>
`,
  `
body {
  padding: 1rem;
}

.lesson {
  color: #222222;
  background-color: #fff7ed;
  padding: 1.5rem;
  border-radius: 12px;
}

.start {
  color: white;
  background-color: #0f766e;
  padding: 0.75rem 1.5rem;
  border: none;
  border-radius: 8px;
  font: inherit;
}
`,
)}
`,
  answer: `
${playCss(
  `
<div class="lesson">
  <h2>មេរៀនទី 1៖ ស្គាល់ភ្លេង</h2>
  <p>ស្ដាប់សំឡេងស្គរ និងទ្រ។</p>
  <button class="start">ចាប់ផ្ដើម</button>
</div>
`,
  `
body {
  padding: 1rem;
}

.lesson {
  color: #222222;
  background-color: #fff7ed;
  padding: 1.5rem;
  border-radius: 12px;
  transition: transform 200ms;
}

.lesson:hover {
  transform: translateY(-4px);
}

.start {
  color: white;
  background-color: #0f766e;
  padding: 0.75rem 1.5rem;
  border: none;
  border-radius: 8px;
  font: inherit;
  transition: background-color 200ms;
}

.start:hover {
  background-color: #115e59;
}

@media (prefers-reduced-motion: reduce) {
  * {
    transition: none !important;
  }
}
`,
)}
`,
  keyPoints: [
    '`transition` ធ្វើឲ្យតម្លៃប្ដូរបន្តិចម្ដងៗ។',
    'ដាក់ `transition` លើច្បាប់ធម្មតា មិនមែន `:hover`។',
    '`transform` ផ្លាស់ទីដោយមិនរុញធាតុផ្សេង។',
    'ប្រើ `150ms` ដល់ `300ms` សម្រាប់ប៊ូតុង និងកាត។',
    'គោរព `prefers-reduced-motion`។',
  ],
  questions: [
    mc(
      'គួរសរសេរ `transition` នៅឯណា?',
      [
        ['លើច្បាប់ធម្មតារបស់ធាតុ', true],
        ['តែក្នុង `:hover`', false],
        ['ក្នុង `<head>`', false],
        ['ក្នុង `:visited`', false],
      ],
      'ដូច្នេះវារលូនទាំងពេលចូល និងពេលចេញ។',
    ),
    mc(
      '`500ms` ស្មើប៉ុន្មានវិនាទី?',
      [
        ['0.5', true],
        ['5', false],
        ['50', false],
        ['0.05', false],
      ],
      '1000ms = 1 វិនាទី។',
    ),
    mc(
      'កូដណាផ្លាស់កាតឡើងលើ ដោយមិនរុញធាតុផ្សេង?',
      [
        ['`transform: translateY(-4px);`', true],
        ['`margin-top: -4px;`', false],
        ['`height: 4px;`', false],
        ['`transform: translateY(4px);`', false],
      ],
      'លេខអវិជ្ជមានឡើងលើ។ `margin` ធ្វើឲ្យធាតុក្រោមរើតាម។',
    ),
    mc(
      '`transform: scale(1.1)` ធ្វើអ្វី?',
      [
        ['ពង្រីក 10%', true],
        ['ពង្រីក 11 ដង', false],
        ['បង្វិល 1.1 ដឺក្រេ', false],
        ['បង្រួម 10%', false],
      ],
      '`1` ជាទំហំដើម ដូច្នេះ `1.1` គឺធំជាង 10%។',
    ),
    mc(
      'Property ណាធម្មតាលោតភ្លាម មិនប្ដូររលូន?',
      [
        ['`display`', true],
        ['`opacity`', false],
        ['`color`', false],
        ['`transform`', false],
      ],
      'គ្មានតម្លៃពាក់កណ្ដាលរវាង `none` និង `block` ទេ។',
    ),
    mc(
      '`@media (prefers-reduced-motion: reduce)` សម្រាប់អ្នកណា?',
      [
        ['អ្នកដែលបានបិទចលនាក្នុងការកំណត់ឧបករណ៍', true],
        ['អ្នកមានអ៊ីនធឺណិតយឺត', false],
        ['អ្នកប្រើអេក្រង់តូច', false],
        ['អ្នកបោះពុម្ពទំព័រ', false],
      ],
      'ចលនាអាចធ្វើឲ្យពួកគេវិលមុខ។',
    ),
    trueFalse(
      'ប៊ូតុងគួរប្រើ transition 2 វិនាទី ដើម្បីឲ្យស្អាត។',
      false,
      'វាមានអារម្មណ៍យឺត។ 150 ដល់ 300ms ល្អជាង។',
    ),
    trueFalse(
      'អាចប្ដូរពីរយ៉ាងរលូនក្នុងពេលតែមួយ ដោយញែកដោយ `,`។',
      true,
      'ឧទាហរណ៍៖ `transition: transform 200ms, opacity 200ms;`។',
    ),
    trueFalse(
      '`transition: color 200;` ត្រឹមត្រូវ។',
      false,
      'ត្រូវមានឯកតា `ms` ឬ `s`។',
    ),
    fillBlank(
      'បំពេញឈ្មោះ property៖ `__________: background-color 200ms;`',
      ['transition', 'Transition', 'TRANSITION'],
      '`transition` ប្រាប់ថាអ្វីប្ដូររលូន និងរយៈពេលប៉ុន្មាន។',
    ),
  ],
});
