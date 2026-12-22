import {
  code,
  fillBlank,
  lesson,
  mc,
  playCss,
  table,
  trueFalse,
} from '../helpers.mjs';

export const CSS_POSITION = lesson({
  title: 'position និងម៉ឺនុយនៅជាប់ខាងលើ',
  slug: 'css-position',
  minutes: 45,
  objectives: [
    'ដាក់ស្លាកលើជ្រុងកាតដោយ `relative` និង `absolute`។',
    'ធ្វើម៉ឺនុយនៅជាប់ខាងលើដោយ `sticky`។',
    'ដឹងថាពេលណាមិនគួរប្រើ `position`។',
  ],
  body: `
## ចេញពីជួរធម្មតា

Flexbox និង Grid រៀបធាតុ **ក្បែរ** គ្នា។ ពេលខ្លះអ្នកចង់ដាក់ធាតុមួយ **ពីលើ** ធាតុផ្សេង ឬឲ្យវានៅជាប់ពេលអូសទំព័រ។ នោះជាការងាររបស់ \`position\`។

${table(
  ['តម្លៃ', 'ន័យ', 'ប្រើសម្រាប់'],
  [
    ['`static`', 'ធម្មតា', 'ស្ទើរតែទាំងអស់'],
    ['`relative`', 'នៅកន្លែងដើម តែក្លាយជាចំណុចយោង', 'កាតដែលមានស្លាក'],
    ['`absolute`', 'អណ្ដែតលើចំណុចយោង', 'ស្លាកលើជ្រុង'],
    ['`sticky`', 'អូសតាម រួចជាប់នៅគែម', 'ម៉ឺនុយ'],
    ['`fixed`', 'ជាប់នឹងអេក្រង់ជានិច្ច', 'ប៊ូតុងជំនួយ'],
  ],
)}

\`top\`, \`right\`, \`bottom\` និង \`left\` ប្រាប់ចម្ងាយពីគែម។ វា **មិនដំណើរការ** លើ \`static\` ទេ។

## relative និង absolute៖ ធ្វើការជាគូ

គិតពីស្លាកតម្លៃបិទលើប្រអប់ក្នុងផ្សារ។ បើប្រអប់រើទៅណា ស្លាកក៏ទៅជាមួយ។

- ប្រអប់ (មេ) ៖ \`position: relative\`
- ស្លាក (កូន) ៖ \`position: absolute\`

### ឧទាហរណ៍៖ ស្លាកលើជ្រុង

${playCss(
  `
<div class="card">
  <span class="badge">ថ្មី</span>
  <h2>មេរៀនគូររូប</h2>
  <p>រៀនគូរទេសភាពស្រែចម្ការ។</p>
</div>
`,
  `
.card {
  color: #222222;
  background-color: #e0f2fe;
  max-width: 300px;
  margin: 1rem;
  padding: 1.5rem;
  border-radius: 12px;
  position: relative;
}

.badge {
  color: white;
  background-color: #7c2d12;
  padding: 0.25rem 1rem;
  border-radius: 999px;
  position: absolute;
  top: 12px;
  right: 12px;
}
`,
)}

លុប \`position: relative;\` ពីកាត។ ស្លាករត់ទៅជ្រុង **ទំព័រ**! ព្រោះ \`absolute\` រកមេជិតបំផុតដែលមាន \`position\` ក្រៅពី \`static\`។ បើរកមិនឃើញ វាប្រើទំព័រទាំងមូល។

ធាតុ \`absolute\` លែងយកកន្លែងក្នុងជួរ។ ធាតុផ្សេងធ្វើដូចវាមិនមាន ដូច្នេះវាអាចជាន់លើអក្សរ។

## z-index៖ អ្នកណានៅលើ?

ពេលធាតុជាន់គ្នា \`z-index\` ធំជាងនៅលើ។ គិតពីក្រដាសលើតុ។

### ឧទាហរណ៍៖ ក្រដាសពីរ

${playCss(
  `
<div class="table">
  <div class="paper one">ក្រដាសទីមួយ</div>
  <div class="paper two">ក្រដាសទីពីរ</div>
</div>
`,
  `
.table {
  min-height: 170px;
  position: relative;
}

.paper {
  padding: 2rem;
  position: absolute;
}

.one {
  color: white;
  background-color: #0f766e;
  top: 10px;
  left: 10px;
  z-index: 2;
}

.two {
  color: #222222;
  background-color: #fde68a;
  top: 60px;
  left: 90px;
  z-index: 1;
}
`,
)}

ប្ដូរ \`z-index\` របស់ \`.two\` ទៅ \`3\`។ បើគ្មាន \`z-index\` ធាតុដែលសរសេរក្រោយនៅលើ។

## sticky៖ ម៉ឺនុយដែលនៅជាប់

${code(
  `
header {
  position: sticky;
  top: 0;
}
`,
  'css',
)}

ម៉ឺនុយចាប់ផ្ដើមនៅកន្លែងធម្មតា។ ពេលអ្នកអូស ហើយវាដល់ខាងលើ (\`top: 0\`) វាឈប់នៅទីនោះ។

### ឧទាហរណ៍៖ អូសលទ្ធផលចុះក្រោម

${playCss(
  `
<header>
  <strong>ទេសចរណ៍ខេត្តយើង</strong>
  <a href="contact.html">ទំនាក់ទំនង</a>
</header>
<main>
  <h1>កន្លែងគួរទៅ</h1>
  <section>
    <h2>ភ្នំ</h2>
    <p>ឡើងភ្នំពេលព្រឹកព្រលឹម ដើម្បីមើលថ្ងៃរះ។</p>
  </section>
  <section>
    <h2>ទន្លេ</h2>
    <p>ជិះទូកមើលផ្ទះបណ្ដែតទឹក។</p>
  </section>
  <section>
    <h2>ផ្សារ</h2>
    <p>ភ្លក់នំអន្សម និងទឹកអំពៅ។</p>
  </section>
</main>
`,
  `
body {
  margin: 0;
}

header {
  color: white;
  background-color: #0f766e;
  display: flex;
  justify-content: space-between;
  padding: 1rem;
  position: sticky;
  top: 0;
  z-index: 10;
}

header a {
  color: white;
}

main {
  padding: 1rem;
}

section {
  color: #222222;
  background-color: #f0fdf4;
  min-height: 300px;
  margin-bottom: 1rem;
  padding: 1rem;
}
`,
)}

**អូសក្នុងប្រអប់លទ្ធផល**។ ម៉ឺនុយនៅជាប់ខាងលើ។ រួចលុប \`position: sticky;\` ហើយសាកម្ដងទៀត។

ចំណុចសំខាន់បី៖

1. ត្រូវមាន \`top\`។ បើគ្មាន sticky មិនជាប់ទេ។
2. ត្រូវមានពណ៌ផ្ទៃ បើមិនដូច្នេះ អក្សរដែលអូសកាត់នឹងលាយជាមួយម៉ឺនុយ។
3. \`z-index\` ការពារកុំឲ្យធាតុមាន \`position\` ផ្សេងជាន់លើម៉ឺនុយ។

ធ្វើម៉ឺនុយ **ស្ដើង**។ លើទូរស័ព្ទ ម៉ឺនុយខ្ពស់យកកន្លែងអានអស់ច្រើន។

## fixed

\`fixed\` ជាប់នឹងអេក្រង់តាំងពីដើម ហើយលែងយកកន្លែងក្នុងទំព័រ ដូច្នេះវាអាចបិទបាំងអត្ថបទ។ សម្រាប់ម៉ឺនុយ \`sticky\` ងាយជាង ព្រោះវារក្សាកន្លែងរបស់វា។

## កំហុសដែលជួបញឹកញាប់

- **ប្រើ \`absolute\` រៀបទំព័រទាំងមូល** — វាខូចពេលអេក្រង់ប្ដូរទំហំ។ ប្រើ Flexbox ឬ Grid។
- **ស្លាករត់ទៅជ្រុងទំព័រ** — ភ្លេច \`position: relative\` លើកាត។
- **Sticky មិនជាប់** — ភ្លេច \`top: 0\` ឬប្រអប់មេខ្លីពេក។ Sticky ជាប់តែក្នុងមេរបស់វា។
- **\`z-index: 999999\`** — ប្រើលេខតូចដូចជា 1, 2, 10 គឺគ្រប់គ្រាន់។
`,
  task: `
បញ្ចប់ទំព័រនេះ៖

1. ធ្វើឲ្យ \`header\` នៅជាប់ខាងលើពេលអូស និងមាន \`z-index: 10\`។
2. ដាក់ \`.price\` នៅជ្រុង **ក្រោម-ស្ដាំ** នៃរូប ចម្ងាយ \`10px\` ពីគែម។

${playCss(
  `
<header>ហាងម្ហូបអ៊ំស្រី</header>
<div class="photo">
  <img src="images/num-banh-chok.jpg" alt="នំបញ្ចុកមួយចាន">
  <span class="price">6000 រៀល</span>
</div>
<p class="about">អ៊ំស្រីចាប់ផ្ដើមលក់នំបញ្ចុកតាំងពីឆ្នាំ 2005។ សម្លធ្វើពីត្រីស្រស់ និងគ្រឿងបុកដោយដៃរាល់ព្រឹក។</p>
`,
  `
body {
  margin: 0;
}

header {
  color: white;
  background-color: #7c2d12;
  padding: 1rem;
}

.photo img {
  display: block;
  width: 100%;
  height: 260px;
  object-fit: cover;
}

.price {
  color: #222222;
  background-color: #fde68a;
  padding: 0.5rem 1rem;
  border-radius: 8px;
}

.about {
  min-height: 700px;
  padding: 1rem;
}
`,
)}
`,
  answer: `
${playCss(
  `
<header>ហាងម្ហូបអ៊ំស្រី</header>
<div class="photo">
  <img src="images/num-banh-chok.jpg" alt="នំបញ្ចុកមួយចាន">
  <span class="price">6000 រៀល</span>
</div>
<p class="about">អ៊ំស្រីចាប់ផ្ដើមលក់នំបញ្ចុកតាំងពីឆ្នាំ 2005។ សម្លធ្វើពីត្រីស្រស់ និងគ្រឿងបុកដោយដៃរាល់ព្រឹក។</p>
`,
  `
body {
  margin: 0;
}

header {
  color: white;
  background-color: #7c2d12;
  padding: 1rem;
  position: sticky;
  top: 0;
  z-index: 10;
}

.photo {
  position: relative;
}

.photo img {
  display: block;
  width: 100%;
  height: 260px;
  object-fit: cover;
}

.price {
  color: #222222;
  background-color: #fde68a;
  padding: 0.5rem 1rem;
  border-radius: 8px;
  position: absolute;
  right: 10px;
  bottom: 10px;
}

.about {
  min-height: 700px;
  padding: 1rem;
}
`,
)}

**សម្រាប់គេហទំព័ររបស់អ្នក៖** រៀប \`header\` ដោយ Flexbox រួចធ្វើឲ្យវានៅជាប់ខាងលើដោយ \`sticky\` លើទំព័រទាំងបី។
`,
  keyPoints: [
    'មេប្រើ `relative` ហើយកូនប្រើ `absolute` ដើម្បីដាក់ស្លាកលើជ្រុង។',
    '`top` `right` `bottom` `left` មិនដំណើរការលើ `static`។',
    '`position: sticky` ត្រូវការ `top: 0` ដើម្បីជាប់ខាងលើ។',
    '`z-index` ធំជាងនៅលើ ពេលធាតុជាន់គ្នា។',
    'រៀបទំព័រដោយ Flexbox ឬ Grid មិនមែន `absolute` ទេ។',
  ],
  questions: [
    mc(
      'ចង់ដាក់ស្លាកលើជ្រុងកាត។ គូណាត្រឹមត្រូវ?',
      [
        ['កាត `relative` ស្លាក `absolute`', true],
        ['កាត `absolute` ស្លាក `static`', false],
        ['កាត `static` ស្លាក `sticky`', false],
        ['កាត `none` ស្លាក `relative`', false],
      ],
      '`relative` ធ្វើឲ្យកាតជាចំណុចយោងរបស់ស្លាក។',
    ),
    mc(
      'ស្លាក `absolute` រត់ទៅជ្រុងទំព័រ ជំនួសជ្រុងកាត។ ហេតុអ្វី?',
      [
        ['កាតគ្មាន `position: relative`', true],
        ['ស្លាកគ្មានពណ៌', false],
        ['កាតធំពេក', false],
        ['ស្លាកជា `<span>`', false],
      ],
      '`absolute` រកមេជិតបំផុតដែលមាន `position` ក្រៅពី `static`។',
    ),
    mc(
      'កូដណាធ្វើឲ្យម៉ឺនុយនៅជាប់ខាងលើពេលអូស?',
      [
        ['`position: sticky; top: 0;`', true],
        ['`position: sticky;` តែឯង', false],
        ['`position: static; top: 0;`', false],
        ['`display: sticky;`', false],
      ],
      'Sticky ត្រូវការ `top` ដើម្បីដឹងថាត្រូវឈប់នៅណា។',
    ),
    mc(
      'ធាតុ A មាន `z-index: 5` ធាតុ B មាន `z-index: 2` ជាន់គ្នា (ទាំងពីរ `absolute` ក្នុងមេតែមួយ)។ អ្នកណានៅលើ?',
      [
        ['A', true],
        ['B', false],
        ['ទាំងពីរបាត់', false],
        ['អាស្រ័យលើពណ៌', false],
      ],
      'លេខធំជាងនៅលើ។',
    ),
    mc(
      'ហេតុអ្វីម៉ឺនុយ sticky ត្រូវការពណ៌ផ្ទៃ?',
      [
        ['កុំឲ្យអត្ថបទដែលអូសកាត់ លាយជាមួយម៉ឺនុយ', true],
        ['បើគ្មាន sticky មិនដំណើរការ', false],
        ['ដើម្បីឲ្យម៉ឺនុយធំជាង', false],
        ['ដើម្បីលុប `z-index`', false],
      ],
      'ផ្ទៃថ្លាធ្វើឲ្យឃើញអត្ថបទនៅខាងក្រោយ។',
    ),
    mc(
      'វិធីណាល្អបំផុតដើម្បីរៀបកាត 9 ជាក្រឡា?',
      [
        ['Grid', true],
        ['`absolute` ជាមួយ `top` និង `left` លើកាតនីមួយៗ', false],
        ['`fixed`', false],
        ['`z-index`', false],
      ],
      'Grid ប្ដូរតាមអេក្រង់ តែ `absolute` មិនប្ដូរទេ។',
    ),
    trueFalse(
      'ធាតុ `absolute` នៅតែយកកន្លែងក្នុងជួរធម្មតា។',
      false,
      'ធាតុផ្សេងធ្វើដូចវាមិនមាន ដូច្នេះវាអាចជាន់លើគ្នា។',
    ),
    trueFalse(
      '`top: 20px` ផ្លាស់ធាតុដែលជា `position: static`។',
      false,
      '`static` មិនអើពើនឹង `top` ទេ។',
    ),
    trueFalse(
      'ម៉ឺនុយ `sticky` រក្សាកន្លែងរបស់វាក្នុងទំព័រ។',
      true,
      'ដូច្នេះវាមិនបិទបាំងអត្ថបទដំបូង ដូច `fixed` ទេ។',
    ),
    fillBlank(
      'បំពេញពាក្យលើកាត ដើម្បីឲ្យស្លាក `absolute` យោងតាមវា៖ `position: ________;`',
      ['relative', 'Relative', 'RELATIVE'],
      '`relative` ទុកកាតនៅកន្លែងដើម តែធ្វើជាចំណុចយោង។',
    ),
  ],
});
