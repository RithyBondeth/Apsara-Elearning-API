import {
  code,
  fillBlank,
  lesson,
  mc,
  playCss,
  table,
  trueFalse,
} from '../helpers.mjs';

export const CSS_RESPONSIVE_MENU = lesson({
  title: 'ម៉ឺនុយសម្រាប់គ្រប់អេក្រង់',
  slug: 'css-responsive-menu',
  minutes: 45,
  objectives: [
    'ធ្វើឲ្យតំណធំល្មមសម្រាប់ចុចដោយម្រាមដៃ។',
    'ជ្រើសទម្រង់ម៉ឺនុយតាមចំនួនតំណ។',
    'បង្កើតម៉ឺនុយបើក-បិទ ដោយមិនប្រើ JavaScript។',
  ],
  body: `
## ម្រាមដៃធំជាង mouse

Mouse ចុចបានចំណុចតូច។ ម្រាមដៃមិនបានទេ។ ធ្វើឲ្យតំណក្នុងម៉ឺនុយខ្ពស់ប្រហែល **44px** ឡើងទៅ ហើយកុំឲ្យនៅជាប់គ្នាពេក។

### ឧទាហរណ៍៖ តូច និងធំល្មម

${playCss(
  `
<nav class="small">
  <a href="index.html">ទំព័រដើម</a>
  <a href="about.html">អំពីខ្ញុំ</a>
</nav>
<nav class="big">
  <a href="index.html">ទំព័រដើម</a>
  <a href="about.html">អំពីខ្ញុំ</a>
</nav>
`,
  `
nav {
  background-color: #1e3a5f;
  display: flex;
  margin-bottom: 1rem;
}

a {
  color: white;
}

.small {
  gap: 4px;
}

.big a {
  padding: 0.75rem 1rem;
}
`,
)}

Padding ដាក់លើ **តំណ** មិនមែនលើ \`nav\` ទេ។ ដូច្នេះកន្លែងដែលចុចបានធំឡើងពិតប្រាកដ។

## ជ្រើសទម្រង់តាមចំនួនតំណ

${table(
  ['តំណ', 'ទម្រង់សមបំផុតលើទូរស័ព្ទ'],
  [
    ['2 ដល់ 4', 'ជួរដែលចុះបន្ទាត់បាន ឬក្រឡា'],
    ['5 ដល់ 7', 'ជួរដែលអូសបាន'],
    ['ច្រើនជាងនេះ', 'ប៊ូតុងបើក-បិទ'],
  ],
)}

គេហទំព័រតូចភាគច្រើនមានតំណតិច។ បើសម **បង្ហាញតំណទាំងអស់**។ អ្នកអានរកវាឃើញភ្លាម។

## ទម្រង់ទី 1៖ ក្រឡាលើទូរស័ព្ទ ជួរលើកុំព្យូទ័រ

${playCss(
  `
<header>
  <strong>ក្លឹបថតរូប</strong>
  <nav>
    <a href="index.html">ទំព័រដើម</a>
    <a href="about.html">រូបថត</a>
    <a href="about.html">សមាជិក</a>
    <a href="contact.html">ទំនាក់ទំនង</a>
  </nav>
</header>
`,
  `
header {
  color: white;
  background-color: #0f766e;
  padding: 1rem;
}

nav {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.5rem;
  margin-top: 0.75rem;
}

nav a {
  color: #222222;
  background-color: #f0fdf4;
  padding: 0.75rem;
  border-radius: 8px;
  text-align: center;
}

@media (min-width: 600px) {
  header {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  nav {
    display: flex;
    margin-top: 0;
  }
}
`,
)}

លើទូរស័ព្ទ តំណធំៗពីរក្នុងមួយជួរ។ លើកុំព្យូទ័រ អ្វីៗនៅក្នុងជួរតែមួយ។

## ទម្រង់ទី 2៖ ជួរដែលអូសបាន

កម្មវិធីព័ត៌មានជាច្រើនប្រើទម្រង់នេះ។ តំណនៅក្នុងជួរតែមួយ ហើយអូសទៅចំហៀង៖

### ឧទាហរណ៍៖ ប្រភេទព័ត៌មាន

${playCss(
  `
<nav>
  <a href="index.html">ថ្មីៗ</a>
  <a href="index.html">កីឡា</a>
  <a href="index.html">វប្បធម៌</a>
  <a href="index.html">បច្ចេកវិទ្យា</a>
  <a href="index.html">សុខភាព</a>
  <a href="index.html">កសិកម្ម</a>
  <a href="index.html">អន្តរជាតិ</a>
</nav>
`,
  `
nav {
  background-color: #1e3a5f;
  display: flex;
  overflow-x: auto;
}

nav a {
  color: white;
  flex-shrink: 0;
  padding: 0.75rem 1rem;
  white-space: nowrap;
}
`,
)}

- \`overflow-x: auto\`៖ មានតែម៉ឺនុយដែលអូស មិនមែនទំព័រទេ។
- \`flex-shrink: 0\`៖ ហាមតំណរួមតូច។

បញ្ហា៖ អ្នកអានខ្លះមិនដឹងថាអាចអូស។ ដាក់តំណសំខាន់បំផុតនៅខាងមុខ។

## ទម្រង់ទី 3៖ ប៊ូតុងបើក-បិទ

HTML មាន tag ពីរសម្រាប់រឿងនេះ៖ \`<details>\` ជាប្រអប់ដែលបើក-បិទបាន ហើយ \`<summary>\` ជាប៊ូតុងរបស់វា។ **មិនត្រូវការ JavaScript** ហើយវាដំណើរការជាមួយក្ដារចុចដែរ។

### ឧទាហរណ៍៖ ចុចពាក្យម៉ឺនុយ

${playCss(
  `
<header>
  <strong>សាលាភូមិថ្មី</strong>
  <details>
    <summary>ម៉ឺនុយ</summary>
    <nav>
      <a href="index.html">ទំព័រដើម</a>
      <a href="about.html">គ្រូបង្រៀន</a>
      <a href="about.html">ថ្នាក់រៀន</a>
      <a href="about.html">បណ្ណាល័យ</a>
      <a href="contact.html">ទំនាក់ទំនង</a>
    </nav>
  </details>
</header>
<p>ស្វាគមន៍មកកាន់សាលារបស់យើង។</p>
`,
  `
header {
  color: white;
  background-color: #7c2d12;
  padding: 1rem;
}

summary {
  color: #222222;
  background-color: #fde68a;
  margin-top: 0.75rem;
  padding: 0.75rem 1rem;
  border-radius: 8px;
  cursor: pointer;
}

nav {
  display: grid;
}

nav a {
  color: white;
  border-bottom: 1px solid white;
  padding: 0.75rem 1rem;
}

@media (min-width: 600px) {
  nav {
    grid-template-columns: repeat(3, 1fr);
  }
}
`,
)}

ចុចពាក្យ **ម៉ឺនុយ** ដើម្បីបើក រួចអូសក្នុងប្រអប់លទ្ធផល ដើម្បីមើលតំណទាំងអស់។ ចុចម្ដងទៀតដើម្បីបិទ។

\`cursor: pointer\` ប្ដូររូប mouse ទៅជាដៃ ដើម្បីប្រាប់ថាចុចបាន។

សរសេរពាក្យ **«ម៉ឺនុយ»** កុំប្រើតែរូប ☰ ព្រោះមិនមែនគ្រប់គ្នាស្គាល់វាទេ។ នៅវគ្គ JavaScript អ្នកនឹងរៀនធ្វើម៉ឺនុយដែលមានចលនាច្រើនជាងនេះ។

## បង្ហាញថាអ្នកនៅទំព័រណា

ដាក់ \`aria-current="page"\` លើតំណរបស់ទំព័របច្ចុប្បន្ន រួចតុបតែងវា។ កម្មវិធីអានអេក្រង់ក៏អានវាដែរ៖

${playCss(
  `
<nav>
  <a href="index.html">ទំព័រដើម</a>
  <a href="about.html" aria-current="page">អំពីខ្ញុំ</a>
  <a href="contact.html">ទំនាក់ទំនង</a>
</nav>
`,
  `
nav {
  background-color: #1e3a5f;
  display: flex;
  flex-wrap: wrap;
}

nav a {
  color: white;
  padding: 0.75rem 1rem;
}

nav a[aria-current="page"] {
  color: #222222;
  background-color: #fde68a;
  font-weight: 700;
}
`,
)}

\`a[aria-current="page"]\` ជ្រើសតែតំណដែលមាន attribute នោះ។

## កំហុសដែលជួបញឹកញាប់

- **លាក់ម៉ឺនុយដោយ \`display: none\` លើទូរស័ព្ទ** — អ្នកអានគ្មានផ្លូវទៅទំព័រផ្សេង។
- **Padding លើ \`nav\` ជំនួស \`a\`** — ចុចក្បែរអក្សរ គ្មានអ្វីកើតឡើង។
- **ម៉ឺនុយ sticky ខ្ពស់** — បាំងពាក់កណ្ដាលអេក្រង់ទូរស័ព្ទ។ ប្រើ sticky តែពេលវាស្ដើង។
- **ម៉ឺនុយខុសគ្នាលើទំព័រនីមួយៗ** — រក្សាលំដាប់តំណដដែលគ្រប់ទំព័រ។
`,
  task: `
ធ្វើឲ្យម៉ឺនុយនេះប្រើងាយលើគ្រប់អេក្រង់ ដោយកែតែ CSS៖

1. ទូរស័ព្ទ៖ តំណ **មួយក្នុងមួយជួរ** padding \`0.75rem 1rem\`។
2. ចាប់ពី \`600px\`៖ ឈ្មោះនៅឆ្វេង តំណជាជួរដេកនៅស្ដាំ។
3. តំណទំព័របច្ចុប្បន្ន៖ ផ្ទៃ \`#fde68a\` អក្សរ \`#222222\`។

${playCss(
  `
<header>
  <strong>ផ្សារបន្លែស្រស់</strong>
  <nav>
    <a href="index.html" aria-current="page">ទំព័រដើម</a>
    <a href="about.html">តម្លៃថ្ងៃនេះ</a>
    <a href="contact.html">កុម្ម៉ង់</a>
  </nav>
</header>
`,
  `
header {
  color: white;
  background-color: #0f766e;
  padding: 1rem;
}

nav a {
  color: white;
}
`,
)}
`,
  answer: `
${playCss(
  `
<header>
  <strong>ផ្សារបន្លែស្រស់</strong>
  <nav>
    <a href="index.html" aria-current="page">ទំព័រដើម</a>
    <a href="about.html">តម្លៃថ្ងៃនេះ</a>
    <a href="contact.html">កុម្ម៉ង់</a>
  </nav>
</header>
`,
  `
header {
  color: white;
  background-color: #0f766e;
  padding: 1rem;
}

nav {
  display: grid;
  margin-top: 0.75rem;
}

nav a {
  color: white;
  padding: 0.75rem 1rem;
}

nav a[aria-current="page"] {
  color: #222222;
  background-color: #fde68a;
}

@media (min-width: 600px) {
  header {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  nav {
    display: flex;
    margin-top: 0;
  }
}
`,
)}

**សម្រាប់គេហទំព័ររបស់អ្នក៖** ដាក់ម៉ឺនុយនេះលើទំព័រទាំងបី។ ប្ដូរតែកន្លែងដែលមាន \`aria-current="page"\`។ រួចបើកគេហទំព័រលើទូរស័ព្ទពិត ហើយចុចតំណទាំងអស់ដោយម្រាមដៃ។
`,
  keyPoints: [
    'តំណក្នុងម៉ឺនុយគួរខ្ពស់ប្រហែល 44px ឡើងទៅ។',
    'ដាក់ padding លើ `a` ដើម្បីឲ្យកន្លែងចុចធំ។',
    'តំណតិច បង្ហាញទាំងអស់។ តំណច្រើន ប្រើជួរអូស ឬ `<details>`។',
    '`<details>` និង `<summary>` បើក-បិទបានដោយគ្មាន JavaScript។',
    '`aria-current="page"` ប្រាប់ថាអ្នកអាននៅទំព័រណា។',
  ],
  questions: [
    mc(
      'តំណក្នុងម៉ឺនុយទូរស័ព្ទគួរខ្ពស់យ៉ាងហោចប្រហែលប៉ុន្មាន?',
      [
        ['44px', true],
        ['10px', false],
        ['18px', false],
        ['200px', false],
      ],
      'ម្រាមដៃត្រូវការកន្លែងធំជាង mouse។',
    ),
    mc(
      'ដើម្បីឲ្យកន្លែងចុចធំឡើង ត្រូវដាក់ `padding` លើអ្វី?',
      [
        ['`a`', true],
        ['`nav`', false],
        ['`header`', false],
        ['`body`', false],
      ],
      'មានតែផ្ទៃរបស់តំណផ្ទាល់ដែលចុចបាន។',
    ),
    mc(
      'គេហទំព័រមានតំណ 3។ ទម្រង់ណាងាយបំផុតសម្រាប់អ្នកអានលើទូរស័ព្ទ?',
      [
        ['បង្ហាញតំណទាំងអស់', true],
        ['លាក់ទាំងអស់ដោយ `display: none`', false],
        ['លាក់ក្រោយរូប ☰ ដោយគ្មានពាក្យ', false],
        ['ដាក់តំណនៅបាតទំព័រតែម្ដង', false],
      ],
      'បើមានកន្លែង កុំលាក់អ្វី។',
    ),
    mc(
      'Tag ណាជាប៊ូតុងដែលបើក-បិទ `<details>`?',
      [
        ['`<summary>`', true],
        ['`<button>`', false],
        ['`<nav>`', false],
        ['`<header>`', false],
      ],
      '`<summary>` ត្រូវនៅខាងដើមក្នុង `<details>`។',
    ),
    mc(
      'ក្នុងម៉ឺនុយដែលអូសបាន `flex-shrink: 0` ធ្វើអ្វី?',
      [
        ['ហាមតំណរួមតូច', true],
        ['លាក់តំណ', false],
        ['ធ្វើឲ្យតំណចុះបន្ទាត់', false],
        ['លុប padding', false],
      ],
      'តំណរក្សាទំហំ ហើយម៉ឺនុយអូសបានវិញ។',
    ),
    mc(
      'Selector ណាជ្រើសតំណរបស់ទំព័របច្ចុប្បន្ន?',
      [
        ['`a[aria-current="page"]`', true],
        ['`a.aria-current`', false],
        ['`a#page`', false],
        ['`a(aria-current)`', false],
      ],
      'សញ្ញា `[ ]` ជ្រើសតាម attribute។',
    ),
    trueFalse(
      '`<details>` ត្រូវការ JavaScript ដើម្បីបើក-បិទ។',
      false,
      'Browser ធ្វើវាដោយខ្លួនឯង។',
    ),
    trueFalse(
      'គួររក្សាលំដាប់តំណដដែលលើគ្រប់ទំព័រ។',
      true,
      'អ្នកអានមិនចាំបាច់រកម្ដងទៀតទេ។',
    ),
    trueFalse(
      'ម៉ឺនុយ sticky ខ្ពស់ៗ សមបំផុតសម្រាប់ទូរស័ព្ទ។',
      false,
      'វាបាំងអត្ថបទ។ ធ្វើឲ្យវាស្ដើង ឬកុំប្រើ sticky។',
    ),
    fillBlank(
      'បំពេញពាក្យដើម្បីបង្ហាញរូបដៃលើអ្វីដែលចុចបាន៖ `cursor: _______;`',
      ['pointer', 'Pointer', 'POINTER'],
      '`pointer` ប្រាប់អ្នកប្រើថាអាចចុចបាន។',
    ),
  ],
});
