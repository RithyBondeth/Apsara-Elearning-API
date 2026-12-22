import {
  code,
  fillBlank,
  lesson,
  mc,
  playCss,
  table,
  trueFalse,
} from '../helpers.mjs';

export const CSS_FLEXBOX = lesson({
  title: 'Flexbox៖ ជួរដេក និងជួរឈរ',
  slug: 'css-flexbox',
  minutes: 45,
  objectives: [
    'ដាក់ធាតុក្បែរគ្នាដោយ `display: flex`។',
    'ប្រើ `gap`, `flex-direction` និង `flex-wrap`។',
    'ចែកចន្លោះដោយ `flex: 1`។',
  ],
  body: `
## ឪពុកម្ដាយ និងកូន

ស្រមៃថាគ្រូប្រាប់សិស្សឲ្យតម្រង់ជួរ។ គ្រូនិយាយទៅ **ជួរ** ទាំងមូល មិនមែនប្រាប់ម្នាក់ៗទេ។

Flexbox ដូចគ្នា៖ អ្នកសរសេរ \`display: flex\` លើ **ធាតុខាងក្រៅ** ហើយកូនរបស់វា **ផ្ទាល់** រៀបជាជួរ។

### ឧទាហរណ៍៖ បន្ទាត់មួយធ្វើឲ្យប្ដូរទាំងអស់

${playCss(
  `
<div class="row">
  <div class="item">អង្ករ</div>
  <div class="item">ត្រី</div>
  <div class="item">បន្លែ</div>
</div>
`,
  `
.row {
  display: flex;
}

.item {
  color: white;
  background-color: #0f766e;
  border: 2px solid white;
  padding: 1rem;
}
`,
)}

លុប \`display: flex;\` រួចចុច **ដំណើរការ (Run)**។ ប្រអប់ត្រឡប់ទៅលើគ្នាវិញ។

ពាក្យដែលត្រូវចាំ៖ ធាតុខាងក្រៅហៅថា **container** ហើយកូនហៅថា **item**។

## gap៖ ចន្លោះរវាងកូន

\`gap\` ដាក់ចន្លោះ **រវាង** item ប៉ុណ្ណោះ មិនដាក់នៅខាងចុងទេ។ វាងាយជាង margin៖

${code(
  `
.row {
  display: flex;
  gap: 1rem;
}
`,
  'css',
)}

## flex-direction៖ ទិស

${table(
  ['តម្លៃ', 'ទិស'],
  [
    ['`row` (ធម្មតា)', 'ដេក ពីឆ្វេងទៅស្ដាំ'],
    ['`column`', 'ឈរ ពីលើចុះក្រោម'],
  ],
)}

ហេតុអ្វីប្រើ \`column\` បើ block នៅលើគ្នាស្រាប់? ព្រោះអ្នកបាន \`gap\` និងការតម្រឹមដែលអ្នកនឹងរៀននៅមេរៀនបន្ទាប់។

### ឧទាហរណ៍៖ ម៉ឺនុយដេក និងបញ្ជីឈរ

${playCss(
  `
<nav class="menu">
  <a href="index.html">ទំព័រដើម</a>
  <a href="about.html">អំពីខ្ញុំ</a>
  <a href="contact.html">ទំនាក់ទំនង</a>
</nav>
<div class="steps">
  <div>1. លាងដៃ</div>
  <div>2. ត្រៀមគ្រឿង</div>
  <div>3. ចាប់ផ្ដើមចម្អិន</div>
</div>
`,
  `
.menu {
  background-color: #1e3a5f;
  display: flex;
  gap: 1.5rem;
  padding: 1rem;
  margin-bottom: 1rem;
}

.menu a {
  color: white;
}

.steps {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.steps div {
  color: #222222;
  background-color: #fde68a;
  padding: 0.75rem;
}
`,
)}

ប្ដូរ \`column\` ទៅ \`row\` រួចមើលជំហានទាំងបី។

## flex-wrap៖ ពេលអស់កន្លែង

ធម្មតា flex ព្យាយាមដាក់គ្រប់ item ក្នុង **ជួរតែមួយ** ទោះត្រូវច្របាច់វា។ \`flex-wrap: wrap\` អនុញ្ញាតឲ្យចុះបន្ទាត់៖

### ឧទាហរណ៍៖ ស្លាកមុខវិជ្ជា

${playCss(
  `
<div class="tags">
  <span>គណិតវិទ្យា</span>
  <span>រូបវិទ្យា</span>
  <span>គីមីវិទ្យា</span>
  <span>ជីវវិទ្យា</span>
  <span>ប្រវត្តិវិទ្យា</span>
  <span>ភូមិវិទ្យា</span>
  <span>ភាសាអង់គ្លេស</span>
</div>
`,
  `
.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.tags span {
  color: white;
  background-color: #7c2d12;
  padding: 0.4rem 1rem;
  border-radius: 999px;
}
`,
)}

ចុចប៊ូតុង **ទូរស័ព្ទ**៖ ស្លាកចុះបន្ទាត់ដោយខ្លួនឯង។ រួចសាកលុប \`flex-wrap\` ហើយមើលភាពខុសគ្នា។

ចំណាំ៖ \`span\` ជា inline តែក្នុង flex វាទទួល padding ពេញលេញ។ Item គ្រប់ប្រភេទក្លាយជាប្រអប់។

## flex: 1៖ ចែកកន្លែងដែលសល់

ដាក់ \`flex: 1\` លើ item ដើម្បីឲ្យវា **រីក** ពេញកន្លែងដែលសល់។ បើ item ទាំងអស់មាន \`flex: 1\` វាមានទទឹងស្មើគ្នា។

### ឧទាហរណ៍៖ ប្រអប់ស្វែងរក

${playCss(
  `
<div class="search">
  <input type="text" aria-label="ស្វែងរកមេរៀន">
  <button>ស្វែងរក</button>
</div>
<div class="equal">
  <div>ព្រឹក</div>
  <div>រសៀល</div>
  <div>យប់</div>
</div>
`,
  `
.search {
  display: flex;
  gap: 0.5rem;
  margin-bottom: 1rem;
}

.search input {
  flex: 1;
  padding: 0.75rem;
}

.equal {
  display: flex;
  gap: 0.5rem;
}

.equal div {
  color: white;
  background-color: #0f766e;
  flex: 1;
  padding: 1rem;
  text-align: center;
}
`,
)}

ប្រអប់អត្ថបទរីកពេញ ឯប៊ូតុងនៅទំហំដើម។

## កំហុសដែលជួបញឹកញាប់

- **ដាក់ \`display: flex\` លើកូន** — ត្រូវដាក់លើធាតុខាងក្រៅ។
- **ធាតុក្នុងកូនមិនរៀបជាជួរ** — flex មានប្រសិទ្ធភាពតែលើកូនផ្ទាល់ មិនមែនធាតុខាងក្នុងបន្តទៀតទេ។
- **ភ្លេច \`flex-wrap\`** — item ត្រូវច្របាច់ ឬហៀរចេញលើទូរស័ព្ទ។
- **\`gap\` មិនដំណើរការ** — ភ្លេច \`display: flex\`។
`,
  task: `
រៀបផ្នែកនេះដោយ Flexbox៖

1. \`.menu\`៖ តំណនៅជាជួរដេក ចន្លោះ \`1rem\` និងចុះបន្ទាត់បាន។
2. \`.teams\`៖ ក្រុមទាំងពីរនៅក្បែរគ្នា ចន្លោះ \`1rem\` ទទឹងស្មើគ្នា។
3. \`.members\`៖ ឈ្មោះនៅជាជួរឈរ ចន្លោះ \`0.5rem\`។

${playCss(
  `
<nav class="menu">
  <a href="index.html">ការប្រកួត</a>
  <a href="about.html">ក្រុម</a>
  <a href="contact.html">ចុះឈ្មោះ</a>
</nav>
<div class="teams">
  <div class="team">
    <h2>ក្រុមខ្លា</h2>
    <div class="members">
      <span>វិសាល</span>
      <span>ម៉ាលី</span>
    </div>
  </div>
  <div class="team">
    <h2>ក្រុមដំរី</h2>
    <div class="members">
      <span>រតនា</span>
      <span>សុវណ្ណ</span>
    </div>
  </div>
</div>
`,
  `
.team {
  color: #222222;
  background-color: #fff7ed;
  padding: 1rem;
}
`,
)}
`,
  answer: `
${playCss(
  `
<nav class="menu">
  <a href="index.html">ការប្រកួត</a>
  <a href="about.html">ក្រុម</a>
  <a href="contact.html">ចុះឈ្មោះ</a>
</nav>
<div class="teams">
  <div class="team">
    <h2>ក្រុមខ្លា</h2>
    <div class="members">
      <span>វិសាល</span>
      <span>ម៉ាលី</span>
    </div>
  </div>
  <div class="team">
    <h2>ក្រុមដំរី</h2>
    <div class="members">
      <span>រតនា</span>
      <span>សុវណ្ណ</span>
    </div>
  </div>
</div>
`,
  `
.menu {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  margin-bottom: 1rem;
}

.teams {
  display: flex;
  gap: 1rem;
}

.team {
  color: #222222;
  background-color: #fff7ed;
  flex: 1;
  padding: 1rem;
}

.members {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}
`,
)}

\`.team\` ជា item របស់ \`.teams\`។ \`.members\` ក៏ជា container ផ្ទាល់ខ្លួនដែរ។ Flex អាចនៅក្នុង flex បាន។
`,
  keyPoints: [
    'ដាក់ `display: flex` លើធាតុខាងក្រៅ កូនផ្ទាល់រៀបជាជួរ។',
    '`gap` ដាក់ចន្លោះរវាង item។',
    '`flex-direction: column` រៀបជាជួរឈរ។',
    '`flex-wrap: wrap` អនុញ្ញាតឲ្យចុះបន្ទាត់ពេលអស់កន្លែង។',
    '`flex: 1` ធ្វើឲ្យ item រីកពេញកន្លែងដែលសល់។',
  ],
  questions: [
    mc(
      'ចង់ឲ្យតំណក្នុង `<nav>` នៅក្បែរគ្នា។ `display: flex` ដាក់លើអ្វី?',
      [
        ['`nav`', true],
        ['`a` នីមួយៗ', false],
        ['`body` ជានិច្ច', false],
        ['`head`', false],
      ],
      'ដាក់លើធាតុខាងក្រៅ (container) ហើយកូនរៀបជាជួរ។',
    ),
    mc(
      'ទិសធម្មតារបស់ flex គឺអ្វី?',
      [
        ['ជួរដេក `row`', true],
        ['ជួរឈរ `column`', false],
        ['ពីក្រោមឡើងលើ', false],
        ['គ្មានទិស', false],
      ],
      'បើមិនសរសេរ `flex-direction` វាប្រើ `row`។',
    ),
    mc(
      'Property ណាដាក់ចន្លោះ **រវាង** item?',
      [
        ['`gap`', true],
        ['`flex-wrap`', false],
        ['`border`', false],
        ['`line-height`', false],
      ],
      '`gap` មិនបន្ថែមចន្លោះនៅខាងចុងទេ។',
    ),
    mc(
      'ស្លាក 10 ត្រូវច្របាច់លើទូរស័ព្ទ។ ត្រូវបន្ថែមអ្វី?',
      [
        ['`flex-wrap: wrap;`', true],
        ['`flex-direction: row;`', false],
        ['`display: none;`', false],
        ['`width: 2000px;`', false],
      ],
      '`wrap` អនុញ្ញាតឲ្យ item ចុះបន្ទាត់ថ្មី។',
    ),
    mc(
      'Item បីសុទ្ធតែមាន `flex: 1`។ លទ្ធផលអ្វី?',
      [
        ['ទទឹងស្មើគ្នា ពេញជួរ', true],
        ['មានតែមួយបង្ហាញ', false],
        ['ទាំងបីមានទទឹង `1px`', false],
        ['នៅលើគ្នា', false],
      ],
      'វាចែកកន្លែងស្មើៗគ្នា។',
    ),
    mc(
      'ក្នុងប្រអប់ស្វែងរក ចង់ឲ្យ `input` រីក តែប៊ូតុងនៅទំហំដើម។ ដាក់ `flex: 1` លើអ្វី?',
      [
        ['`input` ប៉ុណ្ណោះ', true],
        ['`button` ប៉ុណ្ណោះ', false],
        ['ទាំងពីរ', false],
        ['Container', false],
      ],
      'មានតែ `input` ដែលយកកន្លែងសល់ទាំងអស់។',
    ),
    trueFalse(
      '`display: flex` រៀបទាំងកូន និងធាតុក្នុងកូន ជាជួរតែមួយ។',
      false,
      'មានតែកូនផ្ទាល់ទេដែលក្លាយជា item។',
    ),
    trueFalse(
      'Flex container អាចនៅក្នុង flex container ផ្សេង។',
      true,
      'Item មួយអាចមាន `display: flex` ផ្ទាល់ខ្លួន។',
    ),
    trueFalse(
      '`gap` ដំណើរការលើ `div` ធម្មតាដែលគ្មាន `flex` ឬ `grid`។',
      false,
      'សម្រាប់ `div` ធម្មតា ប្រើ `margin`។',
    ),
    fillBlank(
      'បំពេញពាក្យដើម្បីរៀបជាជួរឈរ៖ `flex-direction: ______;`',
      ['column', 'Column', 'COLUMN'],
      '`column` រៀបពីលើចុះក្រោម។',
    ),
  ],
});
