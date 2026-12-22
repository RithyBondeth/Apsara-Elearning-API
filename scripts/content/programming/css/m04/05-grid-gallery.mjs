import {
  code,
  fillBlank,
  lesson,
  mc,
  playCss,
  table,
  trueFalse,
} from '../helpers.mjs';

export const CSS_GRID_GALLERY = lesson({
  title: 'Grid៖ វិចិត្រសាលកាត',
  slug: 'css-grid-gallery',
  minutes: 45,
  objectives: [
    'បង្កើតក្រឡាដែលប្ដូរចំនួនជួរឈរដោយខ្លួនឯង។',
    'ធ្វើឲ្យរូបក្នុងកាតមានទំហំស្មើគ្នា។',
    'ផ្សំ Grid និង Flexbox ក្នុងកាតតែមួយ។',
  ],
  body: `
## បញ្ហា

\`repeat(3, 1fr)\` ស្អាតលើកុំព្យូទ័រ។ ប៉ុន្តែលើទូរស័ព្ទ កាតបីក្នុងមួយជួរចង្អៀតពេក។ យើងចង់បាន៖

- អេក្រង់ធំ៖ កាតច្រើនក្នុងមួយជួរ។
- អេក្រង់តូច៖ កាតមួយក្នុងមួយជួរ។

## មួយបន្ទាត់ដោះស្រាយ

${code('grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));', 'css')}

អានវាបន្តិចម្ដងៗ៖

${table(
  ['ផ្នែក', 'ន័យ'],
  [
    ['`minmax(200px, 1fr)`', 'តូចបំផុត `200px` ធំបំផុតមួយចំណែក'],
    ['`auto-fit`', 'ដាក់ជួរឈរឲ្យច្រើនតាមដែលសម'],
    ['`repeat(…)`', 'ធ្វើដដែលៗ'],
  ],
)}

ជាពាក្យធម្មតា៖ «ដាក់កាតឲ្យច្រើនបំផុត តែកុំឲ្យកាតណាតូចជាង \`200px\` រួចចែកកន្លែងសល់ស្មើៗគ្នា។»

### ឧទាហរណ៍៖ ជួរឈរប្ដូរដោយខ្លួនឯង

${playCss(
  `
<div class="grid">
  <div>មករា</div>
  <div>កុម្ភៈ</div>
  <div>មីនា</div>
  <div>មេសា</div>
  <div>ឧសភា</div>
  <div>មិថុនា</div>
</div>
`,
  `
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 1rem;
}

.grid div {
  color: white;
  background-color: #1e3a5f;
  padding: 1.5rem;
  text-align: center;
}
`,
)}

ចុច **ទូរស័ព្ទ** រួច **កុំព្យូទ័រ**។ ចំនួនជួរឈរប្ដូរ។ រួចប្ដូរ \`180px\` ទៅ \`100px\`៖ មានកាតច្រើនជាងក្នុងមួយជួរ។

ជ្រើសលេខតូចបំផុតដោយសួរថា៖ «កាតតូចប៉ុណ្ណា ដែលនៅតែអានស្រួល?» ភាគច្រើន \`180px\` ដល់ \`280px\` ល្អ។

## រូបក្នុងកាត

រូបមានទំហំខុសគ្នា ធ្វើឲ្យកាតមិនស្មើ។ ប្រើអ្វីដែលអ្នកចេះពីជំពូកទី 3៖

${code(
  `
.card img {
  display: block;
  width: 100%;
  height: 140px;
  object-fit: cover;
}
`,
  'css',
)}

ហើយ \`overflow: hidden\` លើកាត កាត់អ្វីដែលលើសគែម ដូច្នេះជ្រុងរូបមូលតាមកាត។

### ឧទាហរណ៍៖ វិចិត្រសាលពេញលេញ

${playCss(
  `
<div class="gallery">
  <div class="card">
    <img src="images/angkor-wat.jpg" alt="ប្រាសាទអង្គរវត្តពេលថ្ងៃលិច">
    <div class="text">
      <h2>អង្គរវត្ត</h2>
      <p>ដំណើរទស្សនកិច្ចនៅសៀមរាប។</p>
    </div>
  </div>
  <div class="card">
    <img src="images/num-banh-chok.jpg" alt="នំបញ្ចុកមួយចាន">
    <div class="text">
      <h2>នំបញ្ចុក</h2>
      <p>ម្ហូបដែលខ្ញុំចេះធ្វើជាមួយជីដូន។</p>
    </div>
  </div>
  <div class="card">
    <img src="images/school.jpg" alt="អគារសាលា">
    <div class="text">
      <h2>សាលារៀន</h2>
      <p>កន្លែងដែលខ្ញុំជួបមិត្តភក្តិ។</p>
    </div>
  </div>
</div>
`,
  `
* {
  box-sizing: border-box;
}

body {
  background-color: #f1f5f9;
}

.gallery {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 1rem;
}

.card {
  color: #222222;
  background-color: #ffffff;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgb(0 0 0 / 20%);
  overflow: hidden;
}

.card img {
  display: block;
  width: 100%;
  height: 140px;
  object-fit: cover;
}

.text {
  padding: 1rem;
}

.text h2 {
  margin: 0;
}
`,
)}

កាតក្នុងជួរតែមួយខ្ពស់ស្មើគ្នាដោយខ្លួនឯង។ ដូច Flexbox ដែរ Grid លាត item ពីដើម។

## Grid ខាងក្រៅ Flexbox ខាងក្នុង

ទាំងពីរធ្វើការជាមួយគ្នាបាន៖ **Grid** រៀបកាត ហើយ **Flexbox** រៀបខ្លឹមសារក្នុងកាត។ ឧទាហរណ៍នេះរុញតម្លៃទៅបាតកាតដោយ \`margin-top: auto\`៖

${playCss(
  `
<div class="shop">
  <div class="item">
    <h2>ក្រមា</h2>
    <p>ត្បាញដោយដៃ។</p>
    <strong>18000 រៀល</strong>
  </div>
  <div class="item">
    <h2>កន្ត្រកឫស្សី</h2>
    <p>ធ្វើពីឫស្សីក្នុងភូមិ ធន់ និងស្រាល សមសម្រាប់ដាក់ផ្លែឈើ ឬបន្លែពីផ្សារ។</p>
    <strong>25000 រៀល</strong>
  </div>
</div>
`,
  `
.shop {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
  gap: 1rem;
}

.item {
  color: #222222;
  background-color: #fff7ed;
  display: flex;
  flex-direction: column;
  padding: 1rem;
}

.item h2,
.item p {
  margin: 0 0 0.5rem;
}

.item strong {
  color: #7c2d12;
  margin-top: auto;
}
`,
)}

## កំហុសដែលជួបញឹកញាប់

- **លេខតូចបំផុតធំពេក** — \`minmax(500px, 1fr)\` ហៀរចេញលើទូរស័ព្ទ ព្រោះកាតមិនអាចតូចជាង 500។
- **\`minmax(1fr, 200px)\`** — លំដាប់ខុស។ តូចបំផុតមកមុន។
- **រូបខូចរាង** — ភ្លេច \`object-fit: cover\`។
- **កាតពីរធំខ្លាំង** — \`auto-fit\` លាតកាតពេញជួរពេលមានតិច។ ប្រើ \`auto-fill\` បើចង់ឲ្យវារក្សាទំហំ។
`,
  task: `
បង្កើតវិចិត្រសាលក្លឹបសាលា៖

1. \`.clubs\`៖ ក្រឡាដែលកាតតូចបំផុត \`160px\` ចន្លោះ \`1rem\`។
2. រូប៖ ពេញទទឹងកាត កម្ពស់ \`110px\` មិនខូចរាង។
3. \`.club\`៖ ជ្រុងមូល \`12px\` ហើយរូបមិនលើសជ្រុង។

ពិនិត្យទាំងទូរស័ព្ទ និងកុំព្យូទ័រ។

${playCss(
  `
<div class="clubs">
  <div class="club">
    <img src="images/num-banh-chok.jpg" alt="ម្ហូបខ្មែរ">
    <h2>ចម្អិនអាហារ</h2>
  </div>
  <div class="club">
    <img src="images/angkor-wat.jpg" alt="ប្រាសាទបុរាណ">
    <h2>ប្រវត្តិសាស្ត្រ</h2>
  </div>
  <div class="club">
    <img src="images/school.jpg" alt="អគារសាលា">
    <h2>អ្នកណែនាំសាលា</h2>
  </div>
</div>
`,
  `
* {
  box-sizing: border-box;
}

.club {
  color: white;
  background-color: #0f766e;
}

.club h2 {
  font-size: 1.125rem;
  padding: 0 1rem;
}

.club img {
  max-width: 100%;
}
`,
)}
`,
  answer: `
${playCss(
  `
<div class="clubs">
  <div class="club">
    <img src="images/num-banh-chok.jpg" alt="ម្ហូបខ្មែរ">
    <h2>ចម្អិនអាហារ</h2>
  </div>
  <div class="club">
    <img src="images/angkor-wat.jpg" alt="ប្រាសាទបុរាណ">
    <h2>ប្រវត្តិសាស្ត្រ</h2>
  </div>
  <div class="club">
    <img src="images/school.jpg" alt="អគារសាលា">
    <h2>អ្នកណែនាំសាលា</h2>
  </div>
</div>
`,
  `
* {
  box-sizing: border-box;
}

.clubs {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
  gap: 1rem;
}

.club {
  color: white;
  background-color: #0f766e;
  border-radius: 12px;
  overflow: hidden;
}

.club h2 {
  font-size: 1.125rem;
  padding: 0 1rem;
}

.club img {
  display: block;
  width: 100%;
  height: 110px;
  object-fit: cover;
}
`,
)}

**សម្រាប់គេហទំព័ររបស់អ្នក៖** ដាក់រូប ឬចំណង់ចំណូលចិត្តរបស់អ្នកក្នុងវិចិត្រសាលបែបនេះ។
`,
  keyPoints: [
    '`repeat(auto-fit, minmax(200px, 1fr))` ប្ដូរចំនួនជួរឈរតាមអេក្រង់។',
    'ក្នុង `minmax()` តម្លៃតូចបំផុតមកមុន។',
    'រូបក្នុងកាត៖ `width: 100%` កម្ពស់ថេរ និង `object-fit: cover`។',
    '`overflow: hidden` កាត់រូបតាមជ្រុងមូលរបស់កាត។',
    'ប្រើ Grid រៀបកាត និង Flexbox រៀបខ្លឹមសារក្នុងកាត។',
  ],
  questions: [
    mc(
      'ក្នុង `minmax(200px, 1fr)` តើ `200px` ជាអ្វី?',
      [
        ['ទទឹងតូចបំផុតរបស់ជួរឈរ', true],
        ['ទទឹងធំបំផុត', false],
        ['ចន្លោះរវាងកាត', false],
        ['កម្ពស់កាត', false],
      ],
      'តម្លៃទីមួយជាកម្រិតតូចបំផុត។',
    ),
    mc(
      '`auto-fit` ធ្វើអ្វី?',
      [
        ['ដាក់ជួរឈរឲ្យច្រើនតាមដែលសមនឹងទទឹង', true],
        ['កំណត់ជួរឈរបីជានិច្ច', false],
        ['បង្រួមអក្សរ', false],
        ['លាក់កាតដែលលើស', false],
      ],
      'ដូច្នេះទូរស័ព្ទ និងកុំព្យូទ័រមានចំនួនជួរឈរខុសគ្នា។',
    ),
    mc(
      'Container ទទឹង `650px` គ្មាន gap ប្រើ `repeat(auto-fit, minmax(200px, 1fr))` មានកាត 6។ ក្នុងមួយជួរមានប៉ុន្មានកាត?',
      [
        ['3', true],
        ['2', false],
        ['4', false],
        ['6', false],
      ],
      '3 × 200 = 600 សម តែ 4 × 200 = 800 លើស។',
    ),
    mc(
      'ហេតុអ្វី `minmax(500px, 1fr)` មានបញ្ហាលើទូរស័ព្ទ?',
      [
        ['កាតមិនអាចតូចជាង 500 ដូច្នេះវាហៀរចេញ', true],
        ['កាតតូចពេកមើលមិនឃើញ', false],
        ['`px` មិនដំណើរការក្នុង Grid', false],
        ['ទូរស័ព្ទមិនស្គាល់ Grid', false],
      ],
      'ទូរស័ព្ទភាគច្រើនទទឹងប្រហែល 360 ដល់ 430។',
    ),
    mc(
      'កាតមានជ្រុងមូល តែជ្រុងរូបនៅស្រួច។ ត្រូវបន្ថែមអ្វីលើកាត?',
      [
        ['`overflow: hidden;`', true],
        ['`display: none;`', false],
        ['`gap: 0;`', false],
        ['`border: none;`', false],
      ],
      'វាកាត់អ្វីដែលលើសគែមរបស់កាត។',
    ),
    mc(
      'ត្រូវប្រើអ្វីដើម្បីឲ្យរូបទំហំខុសគ្នា មើលទៅស្មើគ្នា ដោយមិនខូចរាង?',
      [
        ['កម្ពស់ថេរ និង `object-fit: cover`', true],
        ['កម្ពស់ថេរតែឯង', false],
        ['`text-align: center`', false],
        ['`border-radius: 50%`', false],
      ],
      '`cover` កាត់គែម ជំនួសការទាញរូប។',
    ),
    trueFalse(
      'Grid និង Flexbox អាចប្រើជាមួយគ្នាក្នុងទំព័រតែមួយ។',
      true,
      'Grid សម្រាប់កាតទាំងអស់ Flexbox សម្រាប់ខាងក្នុងកាត។',
    ),
    trueFalse(
      '`minmax(1fr, 200px)` មានលំដាប់ត្រឹមត្រូវ។',
      false,
      'សរសេរតម្លៃតូចបំផុតមុន៖ `minmax(200px, 1fr)`។',
    ),
    trueFalse(
      'កាតក្នុងជួរដេកតែមួយរបស់ Grid ខ្ពស់ស្មើគ្នាពីដើម។',
      true,
      'Grid លាត item ឲ្យពេញក្រឡារបស់វា។',
    ),
    fillBlank(
      'បំពេញពាក្យ៖ `repeat(auto-____, minmax(200px, 1fr))` ដើម្បីឲ្យកាតលាតពេញជួរ។',
      ['fit', 'Fit', 'FIT'],
      '`auto-fit` លាតកាតពេញកន្លែងដែលសល់។',
    ),
  ],
});
