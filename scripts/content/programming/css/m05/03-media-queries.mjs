import {
  code,
  fillBlank,
  lesson,
  mc,
  playCss,
  table,
  trueFalse,
} from '../helpers.mjs';

export const CSS_MEDIA_QUERIES = lesson({
  title: 'Media query៖ ច្បាប់តាមទំហំអេក្រង់',
  slug: 'css-media-queries',
  minutes: 50,
  objectives: [
    'សរសេរ media query ដោយ `min-width`។',
    'សរសេរ CSS សម្រាប់ទូរស័ព្ទមុន រួចបន្ថែមសម្រាប់អេក្រង់ធំ។',
    'ដាក់ទំព័រមានចំហៀងឲ្យនៅលើគ្នាលើទូរស័ព្ទ។',
  ],
  body: `
## «បើអេក្រង់ធំ ធ្វើបែបនេះ»

ទំហំបត់បែនដោះស្រាយបានច្រើន។ ប៉ុន្តែពេលខ្លះអ្នកចង់ **ប្ដូរការរៀបចំ** ទាំងស្រុង៖ មួយជួរឈរលើទូរស័ព្ទ ពីរជួរឈរលើកុំព្យូទ័រ។ Media query គឺជាច្បាប់ដែលមានលក្ខខណ្ឌ៖

${code(
  `
.page {
  background-color: #fde68a;
}

@media (min-width: 600px) {
  .page {
    background-color: #e0f2fe;
  }
}
`,
  'css',
)}

អាន៖ «បើអេក្រង់ទទឹង **យ៉ាងហោច** 600px ប្រើច្បាប់ក្នុង \`{ }\` នេះដែរ»។

### ឧទាហរណ៍៖ ពណ៌ប្ដូរតាមទំហំ

${playCss(
  `
<p class="box">ប្ដូរទំហំ ហើយមើលពណ៌ខ្ញុំ</p>
`,
  `
.box {
  color: #222222;
  background-color: #fde68a;
  padding: 2rem;
  text-align: center;
}

@media (min-width: 600px) {
  .box {
    color: white;
    background-color: #1e3a5f;
  }
}
`,
)}

ចុច **ទូរស័ព្ទ**៖ លឿង។ ចុច **កុំព្យូទ័រ**៖ ខៀវ។

ចំណាំសញ្ញា \`{ }\` ពីរជាន់៖ មួយសម្រាប់ \`@media\` មួយសម្រាប់ selector។ សញ្ញា \`}\` ចុងក្រោយងាយភ្លេចណាស់។

## ទូរស័ព្ទមុនគេ

សរសេរតាមលំដាប់នេះ៖

1. CSS ធម្មតា = **ទូរស័ព្ទ**។ មួយជួរឈរ សាមញ្ញ។
2. \`@media (min-width: …)\` = **បន្ថែម** សម្រាប់អេក្រង់ធំ។

ហេតុអ្វី? ធម្មតា block នៅលើគ្នាស្រាប់ ដូច្នេះទូរស័ព្ទស្ទើរតែមិនត្រូវការ CSS បន្ថែម។ អ្នកសរសេរតិចជាង ហើយខុសតិចជាង។

${table(
  ['កូដ', 'ដំណើរការពេល', 'ប្រើ'],
  [
    ['`(min-width: 600px)`', '600px **ឡើងទៅ**', 'ទូរស័ព្ទមុនគេ ✔'],
    ['`(max-width: 599px)`', '599px **ចុះមក**', 'ពេលខ្លះ សម្រាប់តែទូរស័ព្ទ'],
  ],
)}

## ជួសជុលទំព័រមានចំហៀង

នៅជំពូកទី 4 ចំហៀង \`150px\` ធ្វើឲ្យទូរស័ព្ទចង្អៀត។ ឥឡូវយើងអាចជួសជុលវា៖

### ឧទាហរណ៍៖ លើគ្នា រួចក្បែរគ្នា

${playCss(
  `
<div class="page">
  <aside>
    <strong>ជំពូក</strong>
    <p>1. ដី</p>
    <p>2. ទឹក</p>
    <p>3. គ្រាប់ពូជ</p>
  </aside>
  <main>
    <h1>ដាំបន្លែនៅផ្ទះ</h1>
    <p>អ្នកអាចដាំត្រកួនក្នុងធុងតូចមួយ។ ដាក់វានៅកន្លែងមានពន្លឺ ហើយស្រោចទឹករាល់ព្រឹក។</p>
  </main>
</div>
`,
  `
.page {
  display: grid;
  gap: 1rem;
}

aside {
  color: white;
  background-color: #0f766e;
  padding: 1rem;
}

main {
  color: #222222;
  background-color: #f0fdf4;
  padding: 1rem;
}

@media (min-width: 600px) {
  .page {
    grid-template-columns: 150px 1fr;
  }
}
`,
)}

មានតែ **មួយបន្ទាត់** ក្នុង media query។ អ្វីផ្សេងទៀតដូចគ្នាទាំងពីរទំហំ ដូច្នេះមិនចាំបាច់សរសេរម្ដងទៀតទេ។

## លេខប៉ុន្មាន?

លេខដែលទំព័រប្ដូរហៅថា **breakpoint**។ កុំទន្ទេញទំហំទូរស័ព្ទគ្រប់ម៉ូដែល។ ពង្រីកទំព័របន្តិចម្ដងៗ ហើយសួរថា៖ «នៅត្រង់ណាដែលវាមានកន្លែងគ្រប់គ្រាន់សម្រាប់ពីរជួរឈរ?» ដាក់ breakpoint នៅទីនោះ។

ភាគច្រើន មួយឬពីរគឺគ្រប់គ្រាន់។ ក្នុងវគ្គនេះយើងប្រើ \`600px\`។

## លំដាប់សំខាន់

Media query **មិន** ធ្វើឲ្យ selector ខ្លាំងជាងមុនទេ។ ច្បាប់ដែលមកក្រោយឈ្នះ ដូចអ្នកបានរៀននៅជំពូកទី 1។ ដូច្នេះដាក់ \`@media\` **ខាងក្រោម** ច្បាប់ធម្មតា។

### ឧទាហរណ៍៖ media query ដែលមិនដំណើរការ

${playCss(
  `
<p class="text">ខ្ញុំគួរធំលើកុំព្យូទ័រ</p>
`,
  `
@media (min-width: 600px) {
  .text {
    font-size: 2.5rem;
  }
}

.text {
  font-size: 1.125rem;
}
`,
)}

លើ **កុំព្យូទ័រ** អក្សរនៅតែតូច ព្រោះច្បាប់ខាងក្រោមជាន់ពីលើ។ ផ្លាស់ \`@media\` ទៅខាងក្រោមបំផុត រួចសាកម្ដងទៀត។

## ត្រូវការ media query ពេលណា?

សាកវិធីបត់បែនមុន៖

- កាតច្រើន → \`repeat(auto-fit, minmax(…))\`
- ចំណងជើង → \`clamp()\`
- ស្លាក ឬតំណ → \`flex-wrap: wrap\`
- ប្ដូរការរៀបចំទំព័រ → **media query**

## កំហុសដែលជួបញឹកញាប់

- **ភ្លេច \`}\` ចុងក្រោយ** — ច្បាប់ដែលមកក្រោយធ្លាក់ចូលក្នុង media query ទាំងអស់។
- **\`@media min-width: 600px\`** — ខ្វះវង់ក្រចក \`( )\`។
- **ដាក់ \`@media\` ខាងលើ** — ច្បាប់ធម្មតាខាងក្រោមឈ្នះ។
- **សរសេរអ្វីៗម្ដងទៀតទាំងអស់** — សរសេរតែអ្វីដែលប្ដូរ។
- **ភ្លេច viewport** — media query គិតថាទូរស័ព្ទជាអេក្រង់ធំ។
`,
  task: `
ទំព័រនេះរៀបល្អលើទូរស័ព្ទហើយ។ បន្ថែម **មួយ** media query សម្រាប់អេក្រង់ចាប់ពី \`600px\`៖

1. \`.recipe\`៖ ពីរជួរឈរស្មើគ្នា (រូបនៅឆ្វេង អត្ថបទនៅស្ដាំ)។
2. \`h1\`៖ ទំហំ \`2.25rem\`។
3. \`.recipe\`៖ padding \`2rem\`។

${playCss(
  `
<div class="recipe">
  <img src="images/num-banh-chok.jpg" alt="នំបញ្ចុកមួយចាន">
  <div>
    <h1>នំបញ្ចុកសម្លខ្មែរ</h1>
    <p>ត្រៀមត្រី ស្លឹកគ្រៃ រមៀត និងខ្ទិះដូង។ ស្ងោរត្រី រួចបុកគ្រឿងឲ្យម៉ត់។</p>
  </div>
</div>
`,
  `
* {
  box-sizing: border-box;
}

.recipe {
  color: #222222;
  background-color: #fff7ed;
  display: grid;
  gap: 1rem;
  padding: 1rem;
}

.recipe img {
  display: block;
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
}

h1 {
  font-size: 1.5rem;
  margin: 0;
}
`,
)}
`,
  answer: `
${playCss(
  `
<div class="recipe">
  <img src="images/num-banh-chok.jpg" alt="នំបញ្ចុកមួយចាន">
  <div>
    <h1>នំបញ្ចុកសម្លខ្មែរ</h1>
    <p>ត្រៀមត្រី ស្លឹកគ្រៃ រមៀត និងខ្ទិះដូង។ ស្ងោរត្រី រួចបុកគ្រឿងឲ្យម៉ត់។</p>
  </div>
</div>
`,
  `
* {
  box-sizing: border-box;
}

.recipe {
  color: #222222;
  background-color: #fff7ed;
  display: grid;
  gap: 1rem;
  padding: 1rem;
}

.recipe img {
  display: block;
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
}

h1 {
  font-size: 1.5rem;
  margin: 0;
}

@media (min-width: 600px) {
  .recipe {
    grid-template-columns: 1fr 1fr;
    padding: 2rem;
  }

  h1 {
    font-size: 2.25rem;
  }
}
`,
)}

Media query តែមួយអាចមានច្បាប់ច្រើន។ ពណ៌ gap និងរូបមិនត្រូវសរសេរម្ដងទៀតទេ។
`,
  keyPoints: [
    '`@media (min-width: 600px) { … }` ដំណើរការពី 600px ឡើងទៅ។',
    'CSS ធម្មតាសម្រាប់ទូរស័ព្ទ រួចបន្ថែមសម្រាប់អេក្រង់ធំ។',
    'ដាក់ media query ខាងក្រោមច្បាប់ធម្មតា។',
    'ក្នុង media query សរសេរតែអ្វីដែលប្ដូរ។',
    'សាក `auto-fit`, `clamp()` និង `flex-wrap` មុន។',
  ],
  questions: [
    mc(
      '`@media (min-width: 600px)` ដំណើរការពេលណា?',
      [
        ['អេក្រង់ទទឹង 600px ឡើងទៅ', true],
        ['អេក្រង់តូចជាង 600px', false],
        ['តែអេក្រង់ 600px ពិតប្រាកដ', false],
        ['គ្រប់អេក្រង់', false],
      ],
      '`min-width` មានន័យថា «យ៉ាងហោច»។',
    ),
    mc(
      'កូដណាត្រឹមត្រូវ?',
      [
        ['`@media (min-width: 600px) { p { color: red; } }`', true],
        ['`@media min-width: 600px { p { color: red; } }`', false],
        ['`@media (min-width: 600px) { color: red; }`', false],
        ['`media (min-width = 600px) { p { color: red; } }`', false],
      ],
      'ត្រូវមាន `@` វង់ក្រចក និង selector នៅខាងក្នុង។',
    ),
    mc(
      'វិធី «ទូរស័ព្ទមុនគេ» មានន័យថាអ្វី?',
      [
        ['CSS ធម្មតាសម្រាប់ទូរស័ព្ទ រួចបន្ថែមសម្រាប់អេក្រង់ធំ', true],
        ['ធ្វើគេហទំព័រសម្រាប់តែទូរស័ព្ទ', false],
        ['ធ្វើពីរគេហទំព័រដាច់គ្នា', false],
        ['លាក់ខ្លឹមសារលើកុំព្យូទ័រ', false],
      ],
      'ទំព័រតែមួយ ហើយ `min-width` បន្ថែមការរៀបចំ។',
    ),
    mc(
      'Media query មានកូដត្រឹមត្រូវ តែមិនដំណើរការ ព្រោះច្បាប់ធម្មតាដែលមាន selector ដូចគ្នានៅខាងក្រោម។ ត្រូវធ្វើអ្វី?',
      [
        ['ផ្លាស់ media query ទៅខាងក្រោមច្បាប់នោះ', true],
        ['លុប viewport', false],
        ['ប្ដូរ `600px` ទៅ `600`', false],
        ['ដាក់ media query ក្នុង HTML', false],
      ],
      'Selector ដូចគ្នា ច្បាប់មកក្រោយឈ្នះ។',
    ),
    mc(
      'CSS៖ `p { color: black; }` រួច `@media (min-width: 600px) { p { color: green; } }`។ លើទូរស័ព្ទ 375px អក្សរពណ៌អ្វី?',
      [
        ['ខ្មៅ', true],
        ['បៃតង', false],
        ['ស', false],
        ['ក្រហម', false],
      ],
      '375 តូចជាង 600 ដូច្នេះ media query មិនដំណើរការ។',
    ),
    mc(
      'ការងារណាត្រូវការ media query ជាងគេ?',
      [
        ['ផ្លាស់ចំហៀងពីខាងលើ ទៅក្បែរអត្ថបទលើអេក្រង់ធំ', true],
        ['ធ្វើឲ្យស្លាកចុះបន្ទាត់', false],
        ['ធ្វើឲ្យចំណងជើងធំបន្តិចម្ដងៗ', false],
        ['ធ្វើឲ្យរូបមិនហៀរចេញ', false],
      ],
      'ការងារផ្សេងទៀតធ្វើបានដោយ `flex-wrap`, `clamp()` និង `max-width`។',
    ),
    trueFalse(
      'ក្នុង media query ត្រូវសរសេរច្បាប់ទាំងអស់ម្ដងទៀត។',
      false,
      'សរសេរតែអ្វីដែលប្ដូរ។ អ្វីផ្សេងនៅដដែល។',
    ),
    trueFalse(
      'Media query មួយអាចមានច្បាប់ច្រើន។',
      true,
      'ដាក់ selector ប៉ុន្មានក៏បានក្នុង `{ }` របស់វា។',
    ),
    trueFalse(
      'ត្រូវមាន breakpoint មួយសម្រាប់ទូរស័ព្ទម៉ូដែលនីមួយៗ។',
      false,
      'ដាក់ breakpoint តាមកន្លែងដែលទំព័ររបស់អ្នកត្រូវការប្ដូរ។',
    ),
    fillBlank(
      'បំពេញពាក្យ៖ `@media (___-width: 600px)` សម្រាប់អេក្រង់ 600px ឡើងទៅ។',
      ['min', 'Min', 'MIN'],
      '`min-width` មានន័យថាយ៉ាងហោច។',
    ),
  ],
});
