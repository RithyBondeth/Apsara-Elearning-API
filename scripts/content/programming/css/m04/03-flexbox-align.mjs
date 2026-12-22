import {
  code,
  fillBlank,
  lesson,
  mc,
  playCss,
  table,
  trueFalse,
} from '../helpers.mjs';

export const CSS_FLEXBOX_ALIGN = lesson({
  title: 'Flexbox៖ តម្រឹម និងចែកចន្លោះ',
  slug: 'css-flexbox-align',
  minutes: 45,
  objectives: [
    'ប្រើ `justify-content` និង `align-items`។',
    'ដាក់ធាតុមួយនៅចំកណ្ដាលពិតប្រាកដ។',
    'បង្កើតក្បាលទំព័រ និងកាតដែលប៊ូតុងស្មើគ្នា។',
  ],
  body: `
## អ័ក្សពីរ

Flex មានអ័ក្សពីរ៖

- **អ័ក្សមេ**៖ ទិសដែល item រៀប។ ធម្មតាគឺដេក។
- **អ័ក្សទទឹង**៖ កាត់កែងនឹងអ័ក្សមេ។ ធម្មតាគឺឈរ។

${table(
  ['Property', 'អ័ក្ស', 'ក្នុងជួរដេក'],
  [
    ['`justify-content`', 'មេ', 'ឆ្វេង ↔ ស្ដាំ'],
    ['`align-items`', 'ទទឹង', 'លើ ↕ ក្រោម'],
  ],
)}

ទាំងពីរសរសេរលើ **container**។

## justify-content

${table(
  ['តម្លៃ', 'លទ្ធផល'],
  [
    ['`flex-start`', 'ផ្ដុំនៅដើម (ធម្មតា)'],
    ['`center`', 'ផ្ដុំនៅកណ្ដាល'],
    ['`flex-end`', 'ផ្ដុំនៅចុង'],
    ['`space-between`', 'ទីមួយនៅដើម ចុងក្រោយនៅចុង ចន្លោះស្មើគ្នា'],
  ],
)}

### ឧទាហរណ៍៖ សាកតម្លៃទាំងបួន

${playCss(
  `
<div class="row">
  <div class="item">1</div>
  <div class="item">2</div>
  <div class="item">3</div>
</div>
`,
  `
.row {
  background-color: #e0f2fe;
  display: flex;
  justify-content: space-between;
  padding: 0.5rem;
}

.item {
  color: white;
  background-color: #1e3a5f;
  padding: 1rem 1.5rem;
}
`,
)}

ប្ដូរ \`space-between\` ទៅ \`center\` រួច \`flex-end\`។

## align-items

ធម្មតាវាជា \`stretch\`៖ item ទាំងអស់លាតឲ្យខ្ពស់ស្មើគ្នា។ \`center\` ដាក់វានៅកណ្ដាលតាមបញ្ឈរ។

### ឧទាហរណ៍៖ រូប និងឈ្មោះ

${playCss(
  `
<div class="person">
  <img src="images/logo.svg" alt="រូបសញ្ញាសាលា">
  <div>
    <strong>ពេជ្រ</strong><br>
    ប្រធានក្លឹបវិទ្យាសាស្ត្រ
  </div>
</div>
`,
  `
.person {
  color: #222222;
  background-color: #f0fdf4;
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem;
}

.person img {
  width: 96px;
  height: 96px;
}
`,
)}

លុប \`align-items: center\` រួចមើលអក្សររំកិលទៅខាងលើ។

## ចំកណ្ដាលពិតប្រាកដ

បន្ទាត់បីនេះដាក់ធាតុនៅកណ្ដាលទាំងដេក និងឈរ។ កាលមុន វាជារឿងពិបាកក្នុង CSS!

${playCss(
  `
<div class="stage">
  <div class="circle">ក</div>
</div>
`,
  `
.stage {
  background-color: #1e3a5f;
  min-height: 200px;
  display: flex;
  justify-content: center;
  align-items: center;
}

.circle {
  color: #222222;
  background-color: #fde68a;
  width: 90px;
  height: 90px;
  border-radius: 50%;
  font-size: 2rem;
  display: flex;
  justify-content: center;
  align-items: center;
}
`,
)}

យើងប្រើវាពីរដង៖ រង្វង់នៅកណ្ដាលឆាក ហើយអក្សរនៅកណ្ដាលរង្វង់។ លែងត្រូវការល្បិច \`line-height\` ទៀតហើយ។

## ពេលប្ដូរទៅ column អ័ក្សក៏ប្ដូរ

ក្នុង \`flex-direction: column\` អ័ក្សមេឈរ។ ដូច្នេះ \`justify-content\` ធ្វើការលើ-ក្រោម ហើយ \`align-items\` ធ្វើការឆ្វេង-ស្ដាំ។ បើច្រឡំ សាកប្ដូរ property ទាំងពីរ។

## ក្បាលទំព័រ

ទម្រង់ដែលអ្នកឃើញគ្រប់ទីកន្លែង៖ ឈ្មោះនៅឆ្វេង ម៉ឺនុយនៅស្ដាំ។

### ឧទាហរណ៍៖ ឈ្មោះ និងម៉ឺនុយ

${playCss(
  `
<header>
  <strong>សាលាបឋមសិក្សាភូមិថ្មី</strong>
  <nav>
    <a href="index.html">ទំព័រដើម</a>
    <a href="index.html">ព័ត៌មាន</a>
    <a href="about.html">អំពីយើង</a>
    <a href="contact.html">ទំនាក់ទំនង</a>
  </nav>
</header>
`,
  `
header {
  color: white;
  background-color: #0f766e;
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 0.75rem;
  padding: 1rem;
}

nav {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
}

nav a {
  color: white;
}
`,
)}

ចុចប៊ូតុង **ទូរស័ព្ទ**៖ \`flex-wrap\` ធ្វើឲ្យម៉ឺនុយចុះក្រោមឈ្មោះ ដោយមិនហៀរចេញ។

## កាតដែលប៊ូតុងស្មើគ្នា

កាតពីរមានអត្ថបទវែងខ្លីខុសគ្នា។ តើធ្វើយ៉ាងណាឲ្យប៊ូតុងនៅបាតស្មើគ្នា? ធ្វើឲ្យកាតជា \`column\` ហើយដាក់ \`margin-top: auto\` លើប៊ូតុង។ \`auto\` យកចន្លោះដែលសល់ទាំងអស់ ហើយរុញប៊ូតុងចុះក្រោម៖

${playCss(
  `
<div class="cards">
  <div class="card">
    <h2>អុក</h2>
    <p>រៀនលេងអុកខ្មែរ។</p>
    <a href="contact.html">ចូលរួម</a>
  </div>
  <div class="card">
    <h2>ថតរូប</h2>
    <p>រៀនថតរូបដោយទូរស័ព្ទ ហើយដើរថតទេសភាពក្នុងភូមិរៀងរាល់ចុងសប្ដាហ៍។</p>
    <a href="contact.html">ចូលរួម</a>
  </div>
</div>
`,
  `
.cards {
  display: flex;
  gap: 1rem;
}

.card {
  color: #222222;
  background-color: #fff7ed;
  flex: 1;
  display: flex;
  flex-direction: column;
  padding: 1rem;
  border-radius: 12px;
}

.card a {
  color: white;
  background-color: #7c2d12;
  margin-top: auto;
  padding: 0.75rem;
  border-radius: 8px;
  text-align: center;
}
`,
)}

## កំហុសដែលជួបញឹកញាប់

- **\`align-items: center\` មិនឃើញប្ដូរ** — container មិនខ្ពស់ជាង item ទេ។ បន្ថែម \`min-height\`។
- **ច្រឡំ \`justify\` និង \`align\`** — *justify* តាមទិស item រៀប។
- **សរសេរលើ item** — \`justify-content\` ត្រូវនៅលើ container។
- **\`space-between\` ជាមួយ item តែមួយ** — វានៅដើម មិនមែនកណ្ដាលទេ។
`,
  task: `
បង្កើតផ្នែកនេះដោយកែតែ CSS៖

1. \`header\`៖ ឈ្មោះនៅឆ្វេង តំណនៅស្ដាំ ហើយតម្រឹមកណ្ដាលតាមបញ្ឈរ។ អនុញ្ញាតឲ្យចុះបន្ទាត់។
2. \`.hero\`៖ អត្ថបទទាំងអស់នៅចំកណ្ដាលទាំងដេក និងឈរ (កម្ពស់យ៉ាងហោច \`220px\`)។

${playCss(
  `
<header>
  <strong>តន្ត្រីភូមិយើង</strong>
  <a href="contact.html">ទិញសំបុត្រ</a>
</header>
<div class="hero">
  <h1>រាត្រីភ្លេងពិណពាទ្យ</h1>
  <p>ថ្ងៃសៅរ៍ ម៉ោង 7 យប់</p>
</div>
`,
  `
header {
  color: white;
  background-color: #7c2d12;
  padding: 1rem;
}

header a {
  color: white;
}

.hero {
  color: #222222;
  background-color: #fde68a;
}
`,
)}
`,
  answer: `
${playCss(
  `
<header>
  <strong>តន្ត្រីភូមិយើង</strong>
  <a href="contact.html">ទិញសំបុត្រ</a>
</header>
<div class="hero">
  <h1>រាត្រីភ្លេងពិណពាទ្យ</h1>
  <p>ថ្ងៃសៅរ៍ ម៉ោង 7 យប់</p>
</div>
`,
  `
header {
  color: white;
  background-color: #7c2d12;
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 0.75rem;
  padding: 1rem;
}

header a {
  color: white;
}

.hero {
  color: #222222;
  background-color: #fde68a;
  min-height: 220px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
}
`,
)}

\`.hero\` ត្រូវការ \`column\` ព្រោះចំណងជើង និងកថាខណ្ឌនៅលើគ្នា។ បើភ្លេច វានឹងនៅក្បែរគ្នា។
`,
  keyPoints: [
    '`justify-content` តម្រឹមតាមអ័ក្សមេ ហើយ `align-items` តាមអ័ក្សទទឹង។',
    '`space-between` រុញ item ទៅចុងទាំងពីរ។',
    '`center` ទាំងពីរ ដាក់ធាតុនៅចំកណ្ដាល។',
    'ក្នុង `column` អ័ក្សទាំងពីរប្ដូរទិស។',
    '`margin-top: auto` រុញប៊ូតុងទៅបាតកាត។',
  ],
  questions: [
    mc(
      'ក្នុងជួរដេក property ណាផ្លាស់ item ទៅឆ្វេង ឬស្ដាំ?',
      [
        ['`justify-content`', true],
        ['`align-items`', false],
        ['`flex-wrap`', false],
        ['`line-height`', false],
      ],
      '`justify-content` ធ្វើការតាមអ័ក្សមេ ដែលដេកពីដើម។',
    ),
    mc(
      'ចង់ឲ្យឈ្មោះនៅឆ្វេងបំផុត ម៉ឺនុយនៅស្ដាំបំផុត។ ប្រើតម្លៃណា?',
      [
        ['`justify-content: space-between;`', true],
        ['`justify-content: center;`', false],
        ['`justify-content: flex-start;`', false],
        ['`align-items: center;`', false],
      ],
      'Item ទីមួយនៅដើម ហើយចុងក្រោយនៅចុង។',
    ),
    mc(
      'កូដណាដាក់កូននៅចំកណ្ដាលទាំងដេក និងឈរ?',
      [
        [
          '`display: flex; justify-content: center; align-items: center;`',
          true,
        ],
        ['`display: flex; text-align: middle;`', false],
        ['`display: block; justify-content: center;`', false],
        ['`display: flex; gap: center;`', false],
      ],
      'មួយសម្រាប់អ័ក្សមេ មួយសម្រាប់អ័ក្សទទឹង។',
    ),
    mc(
      'តម្លៃធម្មតារបស់ `align-items` ធ្វើអ្វី?',
      [
        ['លាត item ឲ្យខ្ពស់ស្មើគ្នា', true],
        ['ដាក់ item នៅកណ្ដាល', false],
        ['លាក់ item', false],
        ['ចុះបន្ទាត់', false],
      ],
      'តម្លៃធម្មតាគឺ `stretch`។',
    ),
    mc(
      'ក្នុង `flex-direction: column` តើ `justify-content` ធ្វើការទិសណា?',
      [
        ['លើ-ក្រោម', true],
        ['ឆ្វេង-ស្ដាំ', false],
        ['ទាំងពីរ', false],
        ['គ្មានទិស', false],
      ],
      'អ័ក្សមេក្លាយជាឈរ ដូច្នេះវាធ្វើការលើ-ក្រោម។',
    ),
    mc(
      'កាតជា flex `column`។ អ្វីរុញប៊ូតុងទៅបាតកាត?',
      [
        ['`margin-top: auto` លើប៊ូតុង', true],
        ['`margin-bottom: auto` លើប៊ូតុង', false],
        ['`padding: auto` លើកាត', false],
        ['`color: auto` លើប៊ូតុង', false],
      ],
      '`auto` យកចន្លោះសល់ទាំងអស់នៅខាងលើប៊ូតុង។',
    ),
    trueFalse(
      '`justify-content` សរសេរលើ container។',
      true,
      'Container គ្រប់គ្រងការរៀបរបស់កូន។',
    ),
    trueFalse(
      '`align-items: center` មើលឃើញច្បាស់ ពេល container ខ្ពស់ជាង item។',
      true,
      'បើគ្មានចន្លោះសល់ គ្មានអ្វីត្រូវផ្លាស់ទី។',
    ),
    trueFalse(
      '`space-between` ដាក់ចន្លោះធំជាងគេនៅមុខ item ទីមួយ។',
      false,
      'Item ទីមួយប៉ះដើម ហើយចន្លោះនៅតែរវាង item។',
    ),
    fillBlank(
      'បំពេញឈ្មោះ property៖ `______-items: center;`',
      ['align', 'Align', 'ALIGN'],
      '`align-items` តម្រឹមតាមអ័ក្សទទឹង។',
    ),
  ],
});
