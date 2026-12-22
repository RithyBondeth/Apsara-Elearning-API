import {
  code,
  fillBlank,
  lesson,
  mc,
  playCss,
  table,
  trueFalse,
} from '../helpers.mjs';

export const CSS_BACKGROUNDS = lesson({
  title: 'រូបភាព និងផ្ទៃខាងក្រោយ',
  slug: 'css-backgrounds',
  minutes: 45,
  objectives: [
    'ធ្វើឲ្យរូបភាពសមនឹងប្រអប់ ដោយមិនខូចរាង។',
    'ដាក់រូបជាផ្ទៃខាងក្រោយ ហើយធ្វើឲ្យអក្សរលើរូបងាយអាន។',
    'ដឹងពេលណាប្រើ `<img>` និងពេលណាប្រើ `background-image`។',
  ],
  body: `
## រូបភាពដែលសមនឹងអេក្រង់

រូបធំអាចហៀរចេញពីអេក្រង់ទូរស័ព្ទ។ ច្បាប់ខ្លីនេះដោះស្រាយគ្រប់រូប៖

${code(
  `
img {
  max-width: 100%;
  height: auto;
}
`,
  'css',
)}

- \`max-width: 100%\`៖ រូបមិនធំជាងប្រអប់ដែលវានៅ។
- \`height: auto\`៖ កម្ពស់ប្ដូរតាមទទឹង ដូច្នេះរូបមិនខូចរាង។

ដាក់វាក្នុង \`style.css\` របស់គេហទំព័រគ្រប់ពេល។

## រូបដែលមានទំហំស្មើគ្នា

ពេលរូបមួយផ្ដេក រូបមួយបញ្ឈរ កាតមើលទៅមិនស្មើគ្នា។ បើកំណត់ទាំងទទឹង និងកម្ពស់ រូបត្រូវទាញឲ្យខូចរាង។ \`object-fit: cover\` ជួយ៖ វា **កាត់គែម** ជំនួសការទាញ។

### ឧទាហរណ៍៖ ទាញ និងកាត់

${playCss(
  `
<p>ទាញឲ្យខូចរាង៖</p>
<img class="stretched" src="images/angkor-wat.jpg" alt="ប្រាសាទអង្គរវត្ត">
<p>កាត់គែម៖</p>
<img class="cropped" src="images/angkor-wat.jpg" alt="ប្រាសាទអង្គរវត្ត">
`,
  `
img {
  width: 110px;
  height: 150px;
}

.cropped {
  object-fit: cover;
}
`,
)}

${table(
  ['តម្លៃ', 'លទ្ធផល'],
  [
    ['`cover`', 'ពេញប្រអប់ គែមខ្លះត្រូវកាត់'],
    ['`contain`', 'ឃើញរូបទាំងមូល អាចមានចន្លោះទទេ'],
  ],
)}

## រូបជាផ្ទៃខាងក្រោយ

\`background-image\` ដាក់រូបនៅ **ក្រោយ** ខ្លឹមសារ៖

${code(
  `
.banner {
  background-image: url("images/angkor-wat.jpg");
  background-size: cover;
  background-position: center;
}
`,
  'css',
)}

${table(
  ['Property', 'ធ្វើអ្វី?'],
  [
    ['`background-image`', 'ជ្រើសឯកសាររូប'],
    ['`background-size: cover`', 'ធ្វើឲ្យរូបពេញប្រអប់'],
    ['`background-position: center`', 'រក្សាផ្នែកកណ្ដាលរបស់រូប'],
    ['`background-repeat: no-repeat`', 'កុំឲ្យរូបតូចដដែលៗ'],
  ],
)}

បើគ្មាន \`background-size\` រូបតូចនឹងដដែលៗដូចក្បឿង។ រូបធំនឹងបង្ហាញតែជ្រុងមួយ។

ប្រអប់ត្រូវមានខ្លឹមសារ ឬ \`min-height\`។ បើទទេ វាមានកម្ពស់ 0 ហើយអ្នកមិនឃើញរូបទេ។

## អក្សរលើរូប

រូបមានកន្លែងភ្លឺ និងងងឹត ដូច្នេះអក្សរងាយលិចបាត់។ ដាក់ **ស្រទាប់ងងឹតថ្លា** នៅពីលើរូប៖

### ឧទាហរណ៍៖ ផ្ទាំងស្វាគមន៍

${playCss(
  `
<div class="banner">
  <h1>សួស្ដី សៀមរាប!</h1>
  <p>រៀនប្រវត្តិប្រាសាទជាមួយយើង</p>
</div>
`,
  `
* {
  box-sizing: border-box;
}

.banner {
  color: white;
  background-color: #222222;
  background-image:
    linear-gradient(rgb(0 0 0 / 60%), rgb(0 0 0 / 60%)),
    url("images/angkor-wat.jpg");
  background-size: cover;
  background-position: center;
  min-height: 220px;
  padding: 3rem 1.5rem;
  text-align: center;
}
`,
)}

- អាចមានផ្ទៃពីរ ញែកដោយ \`,\`។ **ទីមួយនៅខាងលើ**។
- \`linear-gradient\` ពីពណ៌ដដែលទៅពណ៌ដដែល បានស្រទាប់ពណ៌ស្មើមួយ។
- \`background-color\` ជាបម្រុង៖ បើរូបមិនបើក អក្សរសនៅតែអានបាន។

សាកប្ដូរ \`60%\` ទាំងពីរទៅ \`0%\`។ អក្សរកាន់តែពិបាកអាន។

## ពណ៌ប្រែបន្តិចម្ដងៗ

\`linear-gradient\` អាចលាយពណ៌ពីរ៖

${playCss(
  `
<div class="sunset">
  <h2>ថ្ងៃលិចនៅកោះរ៉ុង</h2>
</div>
`,
  `
.sunset {
  color: white;
  background-color: #7c2d12;
  background-image: linear-gradient(to right, #7c2d12, #1e3a5f);
  padding: 2rem;
  border-radius: 12px;
}
`,
)}

\`to right\` ប្រាប់ទិស។ បើគ្មាន ពណ៌ប្រែពីលើចុះក្រោម។ ជ្រើសពណ៌ពីរដែលអក្សរងាយអាន **លើទាំងពីរ**។

## img ឬ background-image?

សួរថា៖ «បើគ្មានរូបនេះ អ្នកអានបាត់ព័ត៌មានទេ?»

${table(
  ['ចម្លើយ', 'ប្រើ', 'ឧទាហរណ៍'],
  [
    ['បាត់', '`<img>` ជាមួយ `alt`', 'រូបម្ហូប រូបសិស្ស ផែនទី'],
    ['មិនបាត់', '`background-image`', 'លំនាំ ផ្ទៃតុបតែង'],
  ],
)}

\`background-image\` គ្មាន \`alt\` ទេ។ អ្នកប្រើកម្មវិធីអានអេក្រង់នឹងមិនដឹងថាមានរូបឡើយ។

## កំហុសដែលជួបញឹកញាប់

- **កំណត់ \`width\` និង \`height\` ដោយគ្មាន \`object-fit\`** — រូបខូចរាង។
- **រូបផ្ទៃមិនឃើញ** — ប្រអប់ទទេ ឬផ្លូវក្នុង \`url()\` ខុស។
- **អក្សរលើរូបដោយផ្ទាល់** — បន្ថែមស្រទាប់ងងឹតថ្លា។
- **រូបធំពេក** — រូបពីទូរស័ព្ទអាចធ្ងន់ច្រើនមេកាបៃ។ បង្រួមវាមុនដាក់លើគេហទំព័រ។
`,
  task: `
បង្កើតទំព័រតូចមួយអំពីនំបញ្ចុក៖

1. \`.hero\`៖ រូប \`images/num-banh-chok.jpg\` ជាផ្ទៃពេញប្រអប់ នៅកណ្ដាល មានស្រទាប់ខ្មៅថ្លា \`60%\` និងពណ៌បម្រុង \`#222222\`។
2. \`.photo\`៖ ទទឹង \`100%\` កម្ពស់ \`160px\` ដោយមិនខូចរាង។

${playCss(
  `
<div class="hero">
  <h1>នំបញ្ចុក</h1>
  <p>អាហារពេលព្រឹកដែលគ្រប់គ្នាចូលចិត្ត</p>
</div>
<img class="photo" src="images/num-banh-chok.jpg" alt="នំបញ្ចុកមួយចាន មានបន្លែស្រស់">
`,
  `
* {
  box-sizing: border-box;
}

.hero {
  color: white;
  padding: 3rem 1.5rem;
  text-align: center;
  margin-bottom: 1rem;
}
`,
)}
`,
  answer: `
${playCss(
  `
<div class="hero">
  <h1>នំបញ្ចុក</h1>
  <p>អាហារពេលព្រឹកដែលគ្រប់គ្នាចូលចិត្ត</p>
</div>
<img class="photo" src="images/num-banh-chok.jpg" alt="នំបញ្ចុកមួយចាន មានបន្លែស្រស់">
`,
  `
* {
  box-sizing: border-box;
}

.hero {
  color: white;
  background-color: #222222;
  background-image:
    linear-gradient(rgb(0 0 0 / 60%), rgb(0 0 0 / 60%)),
    url("images/num-banh-chok.jpg");
  background-size: cover;
  background-position: center;
  padding: 3rem 1.5rem;
  text-align: center;
  margin-bottom: 1rem;
}

.photo {
  width: 100%;
  height: 160px;
  object-fit: cover;
}
`,
)}

**សម្រាប់គេហទំព័ររបស់អ្នក៖** បន្ថែមច្បាប់ \`box-sizing\` និងច្បាប់ \`img\` ពីដើមមេរៀន រួចធ្វើឲ្យ \`main\` នៅកណ្ដាល។ ជ្រើសកាតមួយ ហើយដាក់ padding ជ្រុងមូល និងស្រមោលស្រាល។
`,
  keyPoints: [
    '`max-width: 100%; height: auto;` ធ្វើឲ្យរូបសមនឹងអេក្រង់។',
    '`object-fit: cover` កាត់គែម ជំនួសការទាញរូបឲ្យខូចរាង។',
    '`background-size: cover` ធ្វើឲ្យរូបផ្ទៃពេញប្រអប់។',
    'ដាក់ស្រទាប់ងងឹតថ្លារវាងអក្សរ និងរូប។',
    'រូបដែលមានន័យប្រើ `<img>` ជាមួយ `alt`។',
  ],
  questions: [
    mc(
      'ច្បាប់ណាការពាររូបកុំឲ្យហៀរចេញ ហើយរក្សារាង?',
      [
        ['`max-width: 100%; height: auto;`', true],
        ['`width: 1000px; height: 100px;`', false],
        ['`min-width: 100%; height: 50px;`', false],
        ['`margin: 100%;`', false],
      ],
      'រូបរួមតូចតាមប្រអប់ ហើយកម្ពស់ប្ដូរតាម។',
    ),
    mc(
      '`object-fit: cover` ធ្វើអ្វី?',
      [
        ['ពេញប្រអប់ដោយកាត់គែមខ្លះ', true],
        ['ទាញរូបឲ្យខូចរាង', false],
        ['លាក់រូប', false],
        ['ធ្វើឲ្យរូបដដែលៗ', false],
      ],
      'រូបរក្សាសមាមាត្រ ហើយផ្នែកដែលលើសត្រូវកាត់។',
    ),
    mc(
      'រូបផ្ទៃតូចមួយបង្ហាញដដែលៗដូចក្បឿង។ ត្រូវបន្ថែមអ្វី ដើម្បីឲ្យវាបង្ហាញតែម្ដង?',
      [
        ['`background-repeat: no-repeat;`', true],
        ['`background-color: none;`', false],
        ['`object-fit: contain;`', false],
        ['`border-radius: 50%;`', false],
      ],
      'ធម្មតា រូបផ្ទៃដដែលៗរហូតពេញប្រអប់។',
    ),
    mc(
      'កូដណាត្រឹមត្រូវ?',
      [
        ['`background-image: url("images/a.jpg");`', true],
        ['`background-image: "images/a.jpg";`', false],
        ['`background-image: src="images/a.jpg";`', false],
        ['`image: url(images/a.jpg);`', false],
      ],
      'ឯកសារក្នុង CSS ត្រូវនៅក្នុង `url()`។',
    ),
    mc(
      'វិធីណាល្អបំផុតធ្វើឲ្យអក្សរសលើរូបងាយអាន?',
      [
        ['ដាក់ស្រទាប់ងងឹតថ្លាលើរូប', true],
        ['ធ្វើឲ្យអក្សរតូចជាង', false],
        ['លុប `alt`', false],
        ['ប្រើ `letter-spacing`', false],
      ],
      'ស្រទាប់ងងឹតបង្កើន contrast គ្រប់កន្លែងលើរូប។',
    ),
    mc(
      'រូបណាគួរប្រើ `<img>` មិនមែន `background-image`?',
      [
        ['ផែនទីផ្លូវទៅសាលា', true],
        ['លំនាំចុចៗនៅផ្ទៃទំព័រ', false],
        ['ពណ៌ប្រែនៅក្រោយចំណងជើង', false],
        ['រូបពពកសម្រាប់តុបតែង', false],
      ],
      'ផែនទីមានព័ត៌មាន ដូច្នេះត្រូវការ `alt`។',
    ),
    trueFalse(
      'ប្រអប់ទទេគ្មានកម្ពស់ នៅតែបង្ហាញ `background-image`។',
      false,
      'កម្ពស់ 0 មានន័យថាគ្មានកន្លែងបង្ហាញរូប។ បន្ថែម `min-height`។',
    ),
    trueFalse(
      'គួរដាក់ `background-color` ផង ទោះមានរូបផ្ទៃ។',
      true,
      'បើរូបមិនបើក អក្សរនៅតែអានបាន។',
    ),
    trueFalse(
      '`background-image` អាចមាន `alt`។',
      false,
      'មានតែ `<img>` ដែលមាន `alt`។',
    ),
    fillBlank(
      'បំពេញពាក្យដើម្បីឲ្យរូបផ្ទៃពេញប្រអប់៖ `background-size: ______;`',
      ['cover', 'Cover', 'COVER'],
      '`cover` ពង្រីករូបរហូតពេញប្រអប់។',
    ),
  ],
});
